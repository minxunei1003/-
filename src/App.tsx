import { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { HomeScreen } from './components/HomeScreen';
import { MedCheckScreen } from './components/MedCheckScreen';
import { PasteCheckScreen } from './components/PasteCheckScreen';
import { ProDatabaseScreen } from './components/ProDatabaseScreen';
import { ShareCardScreen } from './components/ShareCardScreen';
import type { ScreenId, ShareDraft } from './types/health';
import { speakText, stopSpeech } from './utils/speech';

const SCREEN_VOICE_SUMMARIES: Record<ScreenId, string> = {
  home: '歡迎使用康健查核。您可以點選貼上 LINE 訊息或截圖查核，或是進入四大健康查核專區查詢專業資料、用藥方法與製作善意分享圖卡。',
  paste: '這裡是網路資料貼上查核區。請將收到的 LINE 健康訊息或網址貼到輸入框，或上傳截圖與語音輸入，再按下開始 AI 查核即可。',
  med: '這裡是如何用藥查核區。您可以點擊開啟相機拍藥袋辨識，或是直接輸入藥品名稱，查詢服藥方式、藥品外觀圖與飲食禁忌。',
  pro: '這裡是專業資料查核專區，收錄衛生福利部國民健康署、食藥署闢謠專區、健康九九與台灣事實查核中心等官方連結與精選實證解答。',
  share: '這裡是正確資訊圖文製作分享區。您可以選擇圖卡底色、修改標題或套用溫暖話術，再一鍵分享給親友或儲存圖片。',
};

const INITIAL_SHARE_DRAFT: ShareDraft = {
  title: '早安平安・正確喝水保健康',
  body: '蘋果無論早晚吃營養都一樣！每天記得少量多次喝足溫開水，照顧自己也提醒親友別信偏方。',
  badgeText: '衛福部實證正確資訊',
  theme: 'beige',
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [shareDraft, setShareDraft] = useState<ShareDraft>(INITIAL_SHARE_DRAFT);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const handleNavigate = useCallback((screen: ScreenId) => {
    stopSpeech();
    setIsSpeaking(false);
    setActiveScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSpeak = useCallback((text: string) => {
    speakText(text, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  }, []);

  const handleToggleHeaderSpeak = useCallback(() => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
    } else {
      handleSpeak(SCREEN_VOICE_SUMMARIES[activeScreen]);
    }
  }, [activeScreen, handleSpeak, isSpeaking]);

  const handleShareDraft = useCallback(
    (draft: ShareDraft) => {
      setShareDraft(draft);
      handleNavigate('share');
    },
    [handleNavigate]
  );

  return (
    <AppShell
      activeScreen={activeScreen}
      onNavigate={handleNavigate}
      isSpeaking={isSpeaking}
      onToggleSpeak={handleToggleHeaderSpeak}
    >
      {activeScreen === 'home' && (
        <HomeScreen onNavigate={handleNavigate} onShareDraft={handleShareDraft} />
      )}
      {activeScreen === 'paste' && (
        <PasteCheckScreen onSpeakText={handleSpeak} onShareDraft={handleShareDraft} />
      )}
      {activeScreen === 'med' && <MedCheckScreen onSpeakText={handleSpeak} />}
      {activeScreen === 'pro' && (
        <ProDatabaseScreen
          onNavigate={handleNavigate}
          onSpeakText={handleSpeak}
          onShareDraft={handleShareDraft}
        />
      )}
      {activeScreen === 'share' && <ShareCardScreen draft={shareDraft} />}
    </AppShell>
  );
}
