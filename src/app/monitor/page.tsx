import type { Metadata } from "next";
import Image from "next/image";

import { PageReady } from "@/components/layout/page-ready";
import statementPortrait from "@/features/information/images/statement-portrait.jpg";
import {
  getMonitorGallery,
  getMonitorPhoto,
} from "@/features/monitor/api/get-monitor-photo";
import { MonitorGallery } from "@/features/monitor/components/monitor-gallery";
import { getVoices } from "@/features/voice/api/get-voices";
import { VoiceSection } from "@/features/voice/components/voice-section";
import { APPLY_CLICK_EVENT, LINE_CLICK_EVENT } from "@/lib/analytics";
import { DEFAULT_SITE_TITLE } from "@/lib/site-metadata";

// The copy on this page is edited here directly, like the About page.

const title = "Wedding Monitor";
const description =
  "春の前撮りモニター 2027年3月〜5月・各月3組限定。通常50,000円のところ35,000円（税込）で、滋賀・京都・大阪の前撮りを撮影します。";

// Google Form for pre-wedding monitor sign-ups (the public answer link, not
// the editor link).
const MONITOR_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf2bZ-UkUQmZAbyBoyaYGl21lM_xYxKa3ZSOPkdZea_-dl-rw/viewform";

const planItems = [
  { label: "撮影時間", value: "2時間" },
  { label: "納品枚数", value: "100枚（データ納品）" },
  { label: "ロケーション", value: "1か所" },
  { label: "衣装・ヘアメイク", value: "お持ち込み" },
  { label: "対応エリア", value: "滋賀・京都・大阪" },
] as const;

const planNotes = [
  "撮影場所により、別途出張費が必要です",
  "ロケ地によっては、撮影料金（施設利用料）がかかる場合がございます",
  "撮影日はご相談のうえ決めます",
  "雨天時は日程変更が可能です",
  "その他のご希望はお気軽にご相談ください",
  "募集は予告なく終了する場合があります",
] as const;

const conditions = [
  "写真をHP・SNSに掲載させていただけること",
  "撮影後の簡単なアンケートへのご回答",
  "アンケート内容を「お客様の声」としてHPに掲載させていただけること",
] as const;

// LINE is the main way in: adding the official account and sending one
// message starts the consultation in the same chat, so nobody applies on
// one channel and then has to reply on another. lin.ee opens the official
// account's friend-add page.
const MONITOR_LINE_URL = "https://lin.ee/qwsiPda";

// LINE first, with the form kept small for anyone who cannot use LINE.
// Shown under the price and again at the end, so nobody has to scroll to
// the bottom to apply. `position` tells the two places apart in GA4.
const MonitorActions = ({ position }: Readonly<{ position: string }>) => (
  <div className="monitor__actions">
    <a
      className="monitor__action"
      data-track={LINE_CLICK_EVENT}
      data-track-position={position}
      href={MONITOR_LINE_URL}
      rel="noreferrer"
      target="_blank"
    >
      公式LINEで申し込む
    </a>
    <a
      className="monitor__secondary-action"
      data-track={APPLY_CLICK_EVENT}
      data-track-position={position}
      href={MONITOR_FORM_URL}
      rel="noreferrer"
      target="_blank"
    >
      LINEが難しい方はフォームから申し込む
    </a>
  </div>
);

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: DEFAULT_SITE_TITLE,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const MonitorPage = async () => {
  // Voices are still few, so Business ones join the Wedding ones here.
  const [photo, gallery, weddingVoices, businessVoices] = await Promise.all([
    getMonitorPhoto(),
    getMonitorGallery(),
    getVoices("wedding"),
    getVoices("business"),
  ]);
  const voices = [...weddingVoices, ...businessVoices];
  // The lead photo first, then the example cuts, as thumbnails under it.
  const galleryPhotos = [...(photo ? [photo] : []), ...gallery].map(
    ({ image, alt }) => ({ image, alt }),
  );

  return (
    <main className="monitor site-shell">
      <PageReady />

      <div className="monitor__head">
        <h1 className="monitor__title" data-reveal="text">
          {title}
        </h1>
        <p className="monitor__kicker" data-reveal="text">
          春の前撮りモニター 2027年3月〜5月・各月3組限定・
          <span className="monitor__kicker-price">35,000円（税込）</span>
        </p>
      </div>

      <div className="monitor__body">
        {galleryPhotos.length > 0 ? (
          <div className="monitor__media">
            <MonitorGallery photos={galleryPhotos} />
          </div>
        ) : null}

        <div className="monitor__copy">
          <div className="monitor__lede" data-reveal="text">
            <p className="monitor__catch">
              <span>ありのままのおふたりで在る、</span>
              <span>その日を残す。</span>
            </p>
            <p>
              {"Êtreは「存在する」という意味のフランス語です。"}
              {"着飾りすぎなくていい。"}
              {"おふたりらしい自然な表情を、写真に残すお手伝いをします。"}
            </p>
          </div>

          <section
            className="monitor__section"
            aria-labelledby="monitor-price"
            data-reveal="text"
          >
            <h2 id="monitor-price">モニター価格</h2>
            <p className="monitor__price">
              <span className="monitor__price-regular">
                通常 <s>50,000円</s>
              </span>
              <span className="monitor__price-offer">
                35,000円<small>（税込）</small>
              </span>
            </p>
            <p>
              {"2027年3月〜5月の撮影限定。"}
              {"早めのご予約がお得です。"}
            </p>
            <p>
              {"ひとりで撮影から編集まで行うため、"}
              {"余分な費用をかけずにお届けしています。"}
            </p>
            <MonitorActions position="top" />
          </section>

          <section
            className="monitor__section"
            aria-labelledby="monitor-plan"
            data-reveal="text"
          >
            <h2 id="monitor-plan">プラン内容</h2>
            <dl className="monitor__plan">
              {planItems.map((item) => (
                <div className="monitor__plan-row" key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            {/* Folded so the costs read as details, not as the last thing
                before applying; the summary names what is inside. */}
            <details className="monitor__details">
              <summary>注意事項（出張費・撮影日・雨天時など）</summary>
              <ul className="monitor__notes">
                {planNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </details>
          </section>

          <section
            className="monitor__section"
            aria-labelledby="monitor-conditions"
            data-reveal="text"
          >
            <h2 id="monitor-conditions">モニターの条件</h2>
            <ul className="monitor__list">
              {conditions.map((condition) => (
                <li key={condition}>{condition}</li>
              ))}
            </ul>
          </section>

          <section
            className="monitor__section"
            aria-labelledby="monitor-apply"
            data-reveal="text"
          >
            <h2 id="monitor-apply">応募方法</h2>
            <p>お申し込みは公式LINEからお願いします。</p>
            <ul className="monitor__list">
              <li>① 下のボタンから友だち追加</li>
              <li>②「モニター希望」とメッセージを送る</li>
            </ul>
            <p>
              そのままLINEで、時期や場所のご相談を始められます。未定のままでも大丈夫です。
            </p>
            <p>
              ※ご連絡後7日間お返事がない場合は、枠を次の方へお譲りします。
            </p>
            <p>
              LINEが難しい方は、こちらのフォームからもお申し込みいただけます。
            </p>
            <MonitorActions position="bottom" />
          </section>

          <section
            className="monitor__photographer"
            aria-labelledby="monitor-photographer"
          >
            <Image
              className="monitor__portrait"
              data-reveal="rise"
              src={statementPortrait}
              alt="髙橋 萌衣のポートレート"
              placeholder="blur"
              sizes="(min-width: 48rem) 8rem, 6rem"
            />
            <div data-reveal="text">
              <h2 id="monitor-photographer">撮影するのはわたしです</h2>
              <p className="monitor__name">髙橋 萌衣 / Takahashi Mei</p>
              <p>
                {"滋賀を拠点に、写真と映像を撮っています。"}
                {"撮影に慣れていなくても、しっかりサポートします。"}
                {"おふたりのペースで、楽しくお話ししながら撮影します。"}
              </p>
            </div>
          </section>

          {/* Last and in smaller type, so the voices never read as part of
              the plan details above. */}
          <VoiceSection
            voices={voices}
            id="monitor-voice"
            title="お客様の声"
            variant="inline"
          />
        </div>
      </div>
    </main>
  );
};

export default MonitorPage;
