package main

import (
	"bytes"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"net/http"
	"net/url"
	"os"
	"sort"
	"strconv"
	"strings"
	"time"
)

type Config struct {
	BotToken    string
	ChannelID   string
	ChannelURL  string
	MiniAppURL  string
	Host        string
	Port        string
	AllowedOrigin string
}

type Telegram struct {
	token string
	http  *http.Client
}

type tgResponse struct {
	OK          bool            `json:"ok"`
	Result      json.RawMessage `json:"result"`
	Description string          `json:"description"`
}

type update struct {
	UpdateID      int `json:"update_id"`
	Message       *struct {
		Chat struct { ID int64 `json:"id"` } `json:"chat"`
		Text string `json:"text"`
	} `json:"message"`
	CallbackQuery *struct {
		ID string `json:"id"`
		Data string `json:"data"`
		Message struct {
			Chat struct { ID int64 `json:"id"` } `json:"chat"`
		} `json:"message"`
	} `json:"callback_query"`
}

type member struct {
	Status  string `json:"status"`
	IsMember bool  `json:"is_member"`
}

func main() {
	cfg := Config{
		BotToken: os.Getenv("BOT_TOKEN"),
		ChannelID: os.Getenv("REQUIRED_CHANNEL_ID"),
		ChannelURL: os.Getenv("REQUIRED_CHANNEL_URL"),
		MiniAppURL: os.Getenv("MINI_APP_URL"),
		Host: os.Getenv("HOST"),
		Port: os.Getenv("PORT"),
		AllowedOrigin: os.Getenv("ALLOWED_ORIGIN"),
	}
	if cfg.Host == "" { cfg.Host = "127.0.0.1" }
	if cfg.Port == "" { cfg.Port = "8080" }
	if cfg.AllowedOrigin == "" { cfg.AllowedOrigin = "*" }
	if cfg.BotToken == "" || cfg.ChannelID == "" || cfg.ChannelURL == "" || cfg.MiniAppURL == "" {
		log.Fatal("Set BOT_TOKEN, REQUIRED_CHANNEL_ID, REQUIRED_CHANNEL_URL and MINI_APP_URL")
	}

	// The client must outlast getUpdates' 25s long-poll window, otherwise every
	// poll aborts and the bot never sees an update.
	tg := &Telegram{token: cfg.BotToken, http: &http.Client{Timeout: 50 * time.Second}}
	go tg.poll(cfg)

	mux := http.NewServeMux()
	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, map[string]any{"ok": true})
	})
	mux.HandleFunc("/api/access", func(w http.ResponseWriter, r *http.Request) {
		setCORS(w, r, cfg.AllowedOrigin)
		if r.Method == http.MethodOptions { w.WriteHeader(http.StatusNoContent); return }
		if r.Method != http.MethodPost {
			writeJSON(w, http.StatusMethodNotAllowed, map[string]any{"ok": false, "error": "POST required"})
			return
		}
		var body struct { InitData string `json:"initData"` }
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 64*1024)).Decode(&body); err != nil || body.InitData == "" {
			writeJSON(w, http.StatusBadRequest, map[string]any{"ok": false, "error": "initData is required"})
			return
		}
		userID, err := validateInitData(body.InitData, cfg.BotToken)
		if err != nil {
			writeJSON(w, http.StatusUnauthorized, map[string]any{"ok": false, "error": "Invalid or expired Telegram session"})
			return
		}
		ok, err := tg.isSubscribed(cfg.ChannelID, userID)
		if err != nil {
			log.Printf("membership check: %v", err)
			writeJSON(w, http.StatusBadGateway, map[string]any{"ok": false, "error": "Could not check channel membership"})
			return
		}
		if !ok {
			writeJSON(w, http.StatusForbidden, map[string]any{"ok": false, "subscribed": false, "channelUrl": cfg.ChannelURL})
			return
		}
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "subscribed": true})
	})

	addr := cfg.Host + ":" + cfg.Port
	log.Printf("Backend listening on %s", addr)
	log.Fatal(http.ListenAndServe(addr, mux))
}

func (t *Telegram) api(method string, payload any, out any) error {
	b, _ := json.Marshal(payload)
	req, err := http.NewRequest(http.MethodPost, "https://api.telegram.org/bot"+t.token+"/"+method, bytes.NewReader(b))
	if err != nil { return err }
	req.Header.Set("Content-Type", "application/json")
	resp, err := t.http.Do(req)
	if err != nil { return err }
	defer resp.Body.Close()
	var result tgResponse
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil { return err }
	if !result.OK { return fmt.Errorf("telegram %s: %s", method, result.Description) }
	if out != nil { return json.Unmarshal(result.Result, out) }
	return nil
}

func (t *Telegram) isSubscribed(channelID string, userID int64) (bool, error) {
	var m member
	err := t.api("getChatMember", map[string]any{"chat_id": channelID, "user_id": userID}, &m)
	if err != nil {
		// Telegram answers 400 PARTICIPANT_ID_INVALID for people who never met
		// the channel, and 400 for a user it cannot resolve at all. Both mean
		// "not a subscriber", not "membership is unknowable".
		msg := err.Error()
		if strings.Contains(msg, "PARTICIPANT_ID_INVALID") ||
			strings.Contains(msg, "user not found") ||
			strings.Contains(msg, "USER_ID_INVALID") {
			return false, nil
		}
		return false, err
	}
	switch m.Status {
	case "creator", "administrator", "member":
		return true, nil
	case "restricted":
		return m.IsMember, nil
	default:
		return false, nil
	}
}

func (t *Telegram) sendStart(chatID int64, cfg Config) {
	// Telegram Bot API expects inline keyboard buttons.
	var subscribed bool
	// A private chat's sender ID equals chat ID.
	ok, err := t.isSubscribed(cfg.ChannelID, chatID)
	if err == nil { subscribed = ok }
	if subscribed {
		t.sendMessage(chatID, "Подписка подтверждена. Открывай статистику 👇", map[string]any{
			"inline_keyboard": [][]any{{map[string]any{"text":"Открыть статистику", "web_app": map[string]string{"url":cfg.MiniAppURL}}}},
		})
		return
	}
	t.sendMessage(chatID, "Чтобы открыть статистику, сначала подпишись на канал, затем нажми «Я подписался».", map[string]any{
		"inline_keyboard": [][]any{
			{map[string]any{"text":"Подписаться на канал", "url":cfg.ChannelURL}},
			{map[string]any{"text":"Я подписался", "callback_data":"check_subscription"}},
		},
	})
}

func (t *Telegram) sendMessage(chatID int64, text string, markup any) {
	payload := map[string]any{"chat_id":chatID, "text":text}
	if markup != nil { payload["reply_markup"] = markup }
	if err := t.api("sendMessage", payload, nil); err != nil { log.Printf("sendMessage: %v", err) }
}

func (t *Telegram) answerCallback(id, text string) {
	if err := t.api("answerCallbackQuery", map[string]any{"callback_query_id":id, "text":text}, nil); err != nil {
		log.Printf("answerCallbackQuery: %v", err)
	}
}

func (t *Telegram) poll(cfg Config) {
	var offset int
	for {
		var updates []update
		err := t.api("getUpdates", map[string]any{"offset":offset, "timeout":25, "allowed_updates":[]string{"message","callback_query"}}, &updates)
		if err != nil { log.Printf("getUpdates: %v", err); time.Sleep(3*time.Second); continue }
		for _, u := range updates {
			offset = u.UpdateID + 1
			if u.Message != nil && strings.HasPrefix(strings.TrimSpace(u.Message.Text), "/start") {
				t.sendStart(u.Message.Chat.ID, cfg)
			}
			if u.CallbackQuery != nil && u.CallbackQuery.Data == "check_subscription" {
				chatID := u.CallbackQuery.Message.Chat.ID
				ok, err := t.isSubscribed(cfg.ChannelID, chatID)
				if err != nil {
					t.answerCallback(u.CallbackQuery.ID, "Не удалось проверить подписку. Попробуй ещё раз.")
					continue
				}
				if ok {
					t.answerCallback(u.CallbackQuery.ID, "Подписка подтверждена!")
					t.sendMessage(chatID, "Готово! Открывай статистику 👇", map[string]any{
						"inline_keyboard": [][]any{{map[string]any{"text":"Открыть статистику", "web_app": map[string]string{"url":cfg.MiniAppURL}}}},
					})
				} else {
					t.answerCallback(u.CallbackQuery.ID, "Я пока не вижу подписку. Подпишись и попробуй снова.")
				}
			}
		}
	}
}

func validateInitData(initData, botToken string) (int64, error) {
	values, err := url.ParseQuery(initData)
	if err != nil { return 0, err }
	hash := values.Get("hash")
	if hash == "" { return 0, errors.New("missing hash") }
	values.Del("hash")
	keys := make([]string, 0, len(values))
	for k := range values { keys = append(keys, k) }
	sort.Strings(keys)
	var parts []string
	for _, k := range keys { parts = append(parts, k+"="+values.Get(k)) }
	checkString := strings.Join(parts, "\n")

	secretMac := hmac.New(sha256.New, []byte("WebAppData"))
	secretMac.Write([]byte(botToken))
	secret := secretMac.Sum(nil)
	dataMac := hmac.New(sha256.New, secret)
	dataMac.Write([]byte(checkString))
	expected := hex.EncodeToString(dataMac.Sum(nil))
	if !hmac.Equal([]byte(expected), []byte(hash)) { return 0, errors.New("bad signature") }

	authDate, err := strconv.ParseInt(values.Get("auth_date"), 10, 64)
	if err != nil { return 0, errors.New("bad auth_date") }
	if time.Now().Unix()-authDate > 24*60*60 || authDate > time.Now().Unix()+60 {
		return 0, errors.New("expired initData")
	}
	var u struct { ID int64 `json:"id"` }
	if err := json.Unmarshal([]byte(values.Get("user")), &u); err != nil || u.ID == 0 {
		return 0, errors.New("bad user")
	}
	return u.ID, nil
}

func setCORS(w http.ResponseWriter, r *http.Request, origin string) {
	requestOrigin := r.Header.Get("Origin")
	if origin == "*" { w.Header().Set("Access-Control-Allow-Origin", "*") } else if requestOrigin == origin {
		w.Header().Set("Access-Control-Allow-Origin", origin)
		w.Header().Set("Vary", "Origin")
	}
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

