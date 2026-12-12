"use client";

/* Local, dimensioned artwork is intentional: these composited scenes do not use image optimization. */
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Image from "next/image";
import adityaPortrait from "@/app/home/assets/aditya-bansod.webp";
import benPortrait from "@/app/home/assets/ben-phillips.webp";
import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Folder,
  Layers2,
  MoreHorizontal,
  Plus,
  X,
  Terminal,
  Mic,
  Video,
  LockKeyhole,
  Headphones,
  List,
  Grid2X2,
  Maximize2,
} from "lucide-react";
import {
  AgentCharacter,
  agents,
  configFor,
  palettes,
  type AgentId,
  type AgentState,
} from "@/design-system/agents";
import { customerStories } from "@/app/customer-stories";
import { mountLanding } from "./runtime";
import { orbitNodes, toolOrder, teamRequests } from "./geometry";
import s from "./landing.module.css";

const Assets = createContext("");
const notifications = [
  { agent: "kit", text: "Your morning handoff is ready.", detail: "Today’s next steps, in one place" },
  { agent: "milo", text: "Three referrals are ready for intake.", detail: "Intake documents organized" },
  { agent: "sage", text: "Tomorrow’s visit briefs are prepared.", detail: "Three visits, ready for your team" },
  { agent: "cleo", text: "Follow-up drafts are ready to review.", detail: "Your team approves the next step" },
] as const;
const iconFiles: Record<string, string> = {
  epic: "integrations/epic.png",
  athena: "integrations/athena.png",
  eclinicalworks: "integrations/eclinicalworks.png",
  salesforce: "integrations/salesforce.png",
  twilio: "integrations/twilio.png",
  availity: "integrations/availity.png",
};
const toolLabels: Record<string, string> = {
  epic: "Epic",
  athena: "athenahealth",
  eclinicalworks: "eClinicalWorks",
  salesforce: "Salesforce Health Cloud",
  twilio: "Twilio",
  availity: "Availity",
  pulse: "Interactly Pulse",
};
const channelApps: Record<string, string> = {
  voice: "Phone",
  mail: "Mail",
  sms: "Messages",
};
function ToolIcon({
  name,
  className = "",
  decorative = false,
}: {
  name: string;
  className?: string;
  decorative?: boolean;
}) {
  const base = useContext(Assets);
  const app = channelApps[name];
  const file = app ? `channels/${app.toLowerCase()}.png` : iconFiles[name];
  const label = app ?? toolLabels[name];
  if (file)
    return (
      <img
        className={`${s.toolIcon} ${app ? s.appIcon : ""} ${className}`}
        src={`${base}/${file}`}
        alt={decorative ? "" : label}
        width="24"
        height="24"
        title={decorative ? undefined : label}
      />
    );
  if (name === "pulse")
    return (
      <span
        className={`${s.pulseIcon} ${s.toolIcon} ${className}`}
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : label}
        aria-hidden={decorative || undefined}
      >
        <Layers2 aria-hidden="true" />
      </span>
    );

  return (
    <MoreHorizontal
      className={`${s.toolIcon} ${className}`}
      aria-hidden="true"
    />
  );
}
function Brand({ word = true }: { word?: boolean }) {
  return (
    <span className={s.brand}>
      <Layers2 aria-hidden="true" />
      {word && <span>Interactly</span>}
    </span>
  );
}
function Cta({
  children = "Explore agents",
  href = "/agents/studio",
  large = false,
  arrow = !large,
}: {
  children?: ReactNode;
  href?: string;
  large?: boolean;
  arrow?: boolean;
}) {
  return (
    <Link href={href} className={large ? s.primaryCta : s.smallCta}>
      {children}
      {arrow && <ArrowRight size={large ? 17 : 14} aria-hidden="true" />}
    </Link>
  );
}
function Portrait({
  agent = "pip",
  state = "idle",
  className = "",
  size = 64,
  frame = "circle",
  studio = false,
}: {
  agent?: AgentId;
  state?: AgentState;
  className?: string;
  size?: number;
  frame?: "circle" | "square";
  studio?: boolean;
}) {
  return (
    <span
      className={`${s.portrait} ${className}`}
      data-portrait-studio={studio ? configFor(agent).palette : undefined}
    >
      <AgentCharacter
        agent={agent}
        state={state}
        size={size}
        fitPortrait={frame}
        decorative
      />
    </span>
  );
}

const intro =
  "Meet your new teammates. Agents that coordinate referrals, prepare for visits, and follow up with patients. Give them a task, connect your tools, and let them get to work. Your team stays in control.";
function Channels() {
  return (
    <div className={s.chatOn}>
      <span>Connect on</span>
      <ToolIcon name="voice" />
      <ToolIcon name="mail" />
      <ToolIcon name="sms" />
    </div>
  );
}
function Hero() {
  const base = useContext(Assets);
  return (
    <section
      className={s.hero}
      data-scene="hero"
      aria-labelledby="agents-title"
    >
      <div className={s.sticky}>
        <div className={s.heroCards} data-hero-cards aria-hidden="true">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className={s.heroCard}
              data-hero-card
              data-portrait-studio={agent.palette}
            >
              <AgentCharacter agent={agent.id} size={64} fitPortrait="card" decorative />
            </div>
          ))}
        </div>
        <div className={s.heroCenter} data-hero-center>
          <h1 id="agents-title">
            Agents of Care
            <br />
            On your team.
          </h1>
          <Cta large>Meet your first agent</Cta>
          <Channels />
        </div>
        <p className={s.intro} data-intro aria-hidden="true">
          <span className={s.introAccessible}>{intro}</span>
          {intro.split(" ").map((word, i) => (
            <Fragment key={i}>
              <span className={s.introWord} aria-hidden="true">
                {Array.from(word).map((char, j) => (
                  <span key={j} data-intro-char>
                    {char}
                  </span>
                ))}
              </span>{" "}
            </Fragment>
          ))}
        </p>
        <div className={s.heroFootnotes} data-hero-footer>
          <div className={s.mobileChannels}>
            <Channels />
          </div>
          <div className={s.worksWith}>
            <span>Works with</span>
            {["epic", "athena", "eclinicalworks", "salesforce", "twilio"].map((name) => (
              <img
                key={name}
                className={s.toolIcon}
                src={`${base}/integrations/marks/${name}.png`}
                alt={toolLabels[name]}
                title={toolLabels[name]}
                width={20}
                height={20}
              />
            ))}
            <span>+ more</span>
          </div>
        </div>
      </div>
    </section>
  );
}
function Copy({
  children,
  title,
  badges,
  cta,
  active = true,
  name,
}: {
  children: ReactNode;
  title: ReactNode;
  badges?: boolean;
  cta?: ReactNode;
  active?: boolean;
  name: string;
}) {
  return (
    <div
      className={s.sceneCopy}
      data-copy={name}
      data-active={active}
      aria-hidden={!active}
      inert={!active}
    >
      <h2>{title}</h2>
      {badges && (
        <div className={s.badges}>
          {[
            ["sms", "SMS"],
            ["pulse", "Pulse"],
            ["mail", "Email"],
          ].map(([name, label]) => (
            <span key={name}>
              <ToolIcon name={name} decorative />
              {label}
            </span>
          ))}
        </div>
      )}
      <p>{children}</p>
      {cta ?? <Cta href="/platform">Learn more</Cta>}
    </div>
  );
}
function PhoneApp({ app }: { app: string }) {
  return (
    <div
      className={`${s.phoneApp} ${s[app === "sms" ? "imessage" : app === "pulse" ? "slack" : app]}`}
      data-phone-app={app}
    >
      <div className={s.phoneStatus}>
        <span>9:41</span>
        <svg viewBox="0 0 48 14" aria-hidden="true">
          <path
            fill="currentColor"
            d="M0 10h3v4H0zm5-3h3v7H5zm5-3h3v10h-3zm5-3h3v13h-3z"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            d="M22 5q6-6 12 0M24 8q4-4 8 0M26 11q2-2 4 0"
          />
          <rect
            x="37"
            y="3"
            width="9"
            height="8"
            rx="2"
            fill="none"
            stroke="currentColor"
          />
          <rect x="39" y="5" width="5" height="4" rx=".5" fill="currentColor" />
          <path stroke="currentColor" d="M48 5v4" />
        </svg>
      </div>
      {app === "sms" ? (
        <>
          <div className={s.messageHeader}>
            <span className={s.phoneRound}>
              <ChevronLeft />
            </span>
            <div>
              <Portrait agent="milo" />
              <span>
                Milo <ChevronRight size={10} />
              </span>
            </div>
            <span className={s.phoneRound}>
              <Video />
            </span>
          </div>
          <div className={s.phoneConversation}>
            <small>Today 9:38 AM</small>
            <div
              data-phone-message="0"
              className={`${s.phoneMessage} ${s.outgoing}`}
            >
              <p>Milo, can you check the referral queue this week?</p>
            </div>
            <div
              data-phone-message="1"
              className={`${s.phoneMessage} ${s.incoming}`}
            >
              <p>
                On it. I’ll organize the incoming referrals and flag anything
                missing for your team to review.
              </p>
            </div>
            <div
              data-phone-message="2"
              className={`${s.phoneMessage} ${s.outgoing}`}
            >
              <p>Perfect, thank you</p>
              <small>Delivered</small>
            </div>
            <div
              data-phone-message="3"
              className={`${s.phoneMessage} ${s.incoming} ${s.typingBubble}`}
            >
              <i />
              <i />
              <i />
            </div>
          </div>
        </>
      ) : app === "pulse" ? (
        <>
          <div className={s.slackHeader}>
            <span className={s.phoneRound}>
              <ChevronLeft />
            </span>
            <div>
              <LockKeyhole />
              <span>
                <strong>Care team</strong>
                <small>Pulse · 12 members</small>
              </span>
            </div>
            <span>
              <List />
              <Headphones />
            </span>
          </div>
          <div className={s.slackConversation}>
            <div data-phone-message="0" className={s.phoneMessage}>
              <Portrait agent="milo" frame="square" />
              <div>
                <strong>
                  Milo <b>APP</b>
                  <time>9:41 AM</time>
                </strong>
                <p>
                  Queue’s ready. Three referrals prepared today, two waiting on
                  your team’s review.
                </p>
                <div className={s.reactions}>
                  <span>✅ 2</span>
                  <span>🎉 3</span>
                </div>
              </div>
            </div>
            <div data-phone-message="1" className={s.phoneMessage}>
              <Portrait agent="sage" frame="square" />
              <div>
                <strong>
                  Sage <time>9:42 AM</time>
                </strong>
                <p>Ready for the morning handoff 🙌</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className={s.mailHeader}>
            <ChevronLeft />
            <span>Inbox</span>
            <span>⌃ &nbsp;⌄</span>
          </div>
          <div className={s.mailConversation}>
            <div
              data-phone-message="0"
              className={`${s.phoneMessage} ${s.mailAuthor}`}
            >
              <Portrait agent="milo" />
              <div>
                <strong>Milo</strong>
                <small>To: You ›</small>
              </div>
              <time>9:02 AM</time>
            </div>
            <hr />
            <div data-phone-message="1" className={s.phoneMessage}>
              <h3>Weekly referral recap, ready for review</h3>
              <p>
                Recap attached with the highlights up top. This week’s intake is
                organized, with the next steps ready for your team.
              </p>
            </div>
            <div data-phone-message="2" className={s.phoneMessage}>
              <p>Two missing-document requests are waiting on your approval.</p>
              <div className={s.miniAttachment}>
                <span className={s.pdfIcon}>PDF</span>
                <span>
                  referral-recap-w30.pdf<small>2.4 MB</small>
                </span>
              </div>
            </div>
          </div>
        </>
      )}
      {app !== "mail" && (
        <div className={s.phoneInput}>
          <Plus size={18} />
          <span>{app === "pulse" ? "Message care team" : "Text message"}</span>
          <Mic size={16} />
        </div>
      )}
      <div className={s.homeIndicator} />
    </div>
  );
}
function Phone() {
  const base = useContext(Assets);
  return (
    <section
      id="capabilities"
      className={s.phoneScene}
      data-scene="phone"
      data-app="sms"
      data-revealed="1"
      data-routines="false"
    >
      <div className={`${s.sticky} ${s.sideScene}`}>
        <div className={s.phoneEntrance} data-phone-entrance>
          <div className={s.phoneCopy}>
            <Copy name="chat" title="Chat anywhere" badges>
              Talk to the same agent on web, Pulse, email, or your phone. One
              identity, one memory, wherever you work.
            </Copy>
            <Copy
              name="routines"
              active={false}
              title={
                <>
                  Follow-through that
                  <br />
                  never sleeps
                </>
              }
              cta={
                <Cta href="/platform/workflow-builder">Explore workflows</Cta>
              }
            >
              Turn recurring work into routines. Your agents monitor queues,
              prepare the next step, and keep work moving after your team signs
              off.
            </Copy>
          </div>
          <div className={s.phoneArt}>
            <div className={s.phoneCanvas}>
              <div
                aria-hidden="true"
                className={s.phoneBase}
                style={{
                  "--phone-light-image": `url("${base}/phone-base.webp")`,
                  "--phone-dark-image": `url("${base}/phone-base-dark.webp")`,
                } as CSSProperties}
              />
              <div
                className={s.phoneScreen}
                aria-label="Example conversation with Milo"
              >
                {["sms", "pulse", "mail"].map((app) => (
                  <PhoneApp app={app} key={app} />
                ))}
                <div className={s.lockScreen}>
                  <div className={s.notifications}>
                    {notifications.map(({ agent, text, detail }, i) => (
                      <div
                        key={text}
                        data-notification={i}
                        className={s.notification}
                      >
                        <Portrait agent={agent} size={40} frame="square" />
                        <div>
                          <strong>
                            {agents.find((person) => person.id === agent)?.name}
                            <span>now</span>
                          </strong>
                          <p>{text}</p>
                          <small>{detail}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className={s.phoneFade} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function WindowBar({ title, icon }: { title: string; icon?: ReactNode }) {
  return (
    <div className={s.windowBar}>
      <span className={s.traffic}>
        <i />
        <i />
        <i />
      </span>
      <span>
        {icon}
        {title}
      </span>
      <MoreHorizontal size={13} />
    </div>
  );
}
function FileWindow() {
  const base = useContext(Assets);
  const files = [
    { name: "referral-logs", meta: "6 items", kind: "folder" },
    { name: "intake.pdf", meta: "88 KB", kind: "PDF" },
    { name: "referrals.csv", meta: "4 KB", kind: "CSV" },
    { name: "handoff.txt", meta: "3 KB", kind: "TXT" },
    { name: "screenshot.png", meta: "210 KB", kind: "image" },
    { name: "checklist.pdf", meta: "47 KB", kind: "PDF" },
    { name: "visit-list.csv", meta: "5 KB", kind: "CSV" },
    { name: "companion.svg", meta: "42 KB", kind: "agent" },
  ];
  return (
    <div className={`${s.floatingWindow} ${s.fileWindow}`} data-panel="files">
      <div className={s.fileTabs}>
        <span>
          <Folder size={11} /> This chat
        </span>
        <span>
          <Folder size={11} /> All files
        </span>
        <div>
          <Grid2X2 size={11} />
          <List size={11} />
          <Maximize2 size={11} />
        </div>
      </div>
      <div className={s.fileGrid}>
        {files.map((f) => (
          <div key={f.name}>
            {f.kind === "folder" ? (
              <span className={s.folderIcon} />
            ) : f.kind === "image" ? (
              <img
                src={`${base}/mountains-clean.png`}
                alt=""
                width="34"
                height="34"
              />
            ) : f.kind === "agent" ? (
              <Portrait agent="pip" size={34} frame="square" />
            ) : (
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path
                  d="M10 4a3 3 0 0 1 3-3h19l13 13v30a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3Z"
                  fill="var(--card)"
                  stroke="var(--input)"
                />
                <path d="M32 1v10q0 4 4 4h9" fill="none" stroke="var(--input)" />
                <rect
                  x="1"
                  y="22"
                  width="34"
                  height="19"
                  rx="2"
                  fill={
                    f.kind === "PDF"
                      ? "var(--primary-42)"
                      : f.kind === "CSV"
                        ? "var(--secondary-40)"
                        : "var(--neutral-35)"
                  }
                />
                <text
                  x="18"
                  y="35"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="var(--neutral-100)"
                >
                  {f.kind}
                </text>
              </svg>
            )}
            <b>{f.name}</b>
            <small>{f.meta}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
function BrowserWindow() {
  return (
    <div
      className={`${s.floatingWindow} ${s.browserWindow}`}
      data-panel="browser"
    >
      <div className={s.browserTabs}>
        <span>
          <ToolIcon name="pulse" decorative />
          Pulse <X size={9} />
        </span>
        <span>Referral queue</span>
        <Plus size={10} />
      </div>
      <div className={s.browserToolbar}>
        <ChevronLeft size={10} />
        <ChevronRight size={10} />
        <div>
          <LockKeyhole size={9} />
          pulse.interactly.ai / referrals
        </div>
        <MoreHorizontal size={12} />
      </div>
      <div className={s.browserBody}>
        <strong>
          Referral queue <span>5 received today</span>
        </strong>
        {["Cardiology referral", "Visit documents", "Intake handoff"].map(
          (text, i) => (
            <div key={text}>
              <span className={s.queueDot} />
              <span>{text}</span>
              <small>{i === 1 ? "Needs review" : "Prepared"}</small>
            </div>
          ),
        )}
      </div>
      <div
        className={s.browserAgentCursor}
        style={{ "--cursor-accent": palettes.sage.color } as CSSProperties}
      >
        <svg viewBox="0 0 16 20" aria-hidden="true">
          <path d="M1 1v15l4-4 3 6 3-1-3-6h6Z" />
        </svg>
        <span>
          <Portrait agent="sage" size={20} /> Sage
        </span>
      </div>
    </div>
  );
}
function TerminalWindow() {
  return (
    <div
      className={`${s.floatingWindow} ${s.terminalWindow}`}
      data-panel="terminal"
    >
      <WindowBar title="Workspace" icon={<Terminal size={12} />} />
      <div className={s.terminalCode}>
        <p>
          <span>❯</span> prepare visit-briefs
        </p>
        <p className={s.codeMuted}>Reading your team’s checklist…</p>
        <p>✓ Collected intake documents</p>
        <p>✓ Organized open questions</p>
        <p>✓ Prepared 3 visit briefs</p>
        <p className={s.codeMuted}>
          Waiting for team review <span className={s.cursor}>▌</span>
        </p>
      </div>
    </div>
  );
}
function MemoryWindow() {
  return (
    <div className={`${s.floatingWindow} ${s.memoryWindow}`} data-panel="notes">
      <WindowBar title="Memory" />
      <div className={s.memoryBody}>
        <span>TEAM PREFERENCES</span>
        <h4>A little more helpful, every day.</h4>
        <p>Keep handoffs short and structured.</p>
        <p>Flag missing documents before intake.</p>
        <p>Send the morning summary at 8 AM.</p>
        <div>
          <Check size={12} /> Saved to team memory
        </div>
      </div>
    </div>
  );
}
function Computer() {
  return (
    <section
      className={s.computerScene}
      data-scene="computer"
      data-memory="false"
    >
      <div className={`${s.sticky} ${s.sideScene}`}>
        <div className={s.computerCopy}>
          <Copy name="computer" title="Every agent has their own workspace">
            They organize your files, work across your tools, and prepare the
            next step for your team to review.
          </Copy>
          <Copy
            name="memory"
            active={false}
            title="Agents that learn as you work with them"
            cta={<Cta href="/platform">Explore the platform</Cta>}
          >
            Every interaction makes your agent more helpful.
            <br />
            <br />
            They remember your preferences, learn from corrections, and carry
            that context into future work.
          </Copy>
        </div>
        <div className={s.computerArt}>
          <div className={s.chatWindow}>
            <div className={s.desktopAgentHeader}>
              <Portrait agent="sage" size={30} />
              <div>
                <strong>Sage</strong>
                <span>Visit preparation agent</span>
              </div>
            </div>
            <div className={s.desktopThreads}>
              <div className={s.desktopThread} data-desktop-thread="computer">
                <div className={s.desktopUser}>
                  Can you prepare the visit briefs while we work through today’s
                  appointments?
                </div>
                <p data-reply="first">
                  On it. I’ll gather the intake documents and flag the open
                  questions for your team before tomorrow.
                </p>
              </div>
              <div className={s.desktopThread} data-desktop-thread="memory">
                <div className={s.desktopUser}>
                  Keep the handoff to three bullets, and loop Alex in whenever a
                  document is missing.
                </div>
                <p data-reply="second">
                  Got it. Alex has the open requests. I’ll remember the format
                  and the handoff for next time.
                </p>
              </div>
            </div>
          </div>
          <FileWindow />
          <BrowserWindow />
          <TerminalWindow />
          <MemoryWindow />
        </div>
      </div>
    </section>
  );
}
function PreviewFoot({
  agent = "pip",
  children,
  aside,
}: {
  agent?: AgentId;
  children: ReactNode;
  aside?: string;
}) {
  return (
    <div className={s.previewFooter}>
      <Portrait agent={agent} size={16} />
      <span>{children}</span>
      {aside && <small>{aside}</small>}
    </div>
  );
}
function ToolPreview({ tool }: { tool: string }) {
  return (
    <div
      className={`${s.toolPreview} ${s[`preview_${tool}`]}`}
      data-tool-preview={tool}
    >
      <div className={s.previewTitle}>
        <span>
          <ToolIcon name={tool} decorative />
          {toolLabels[tool]}
        </span>
      </div>
      {tool === "salesforce" ? (
        <>
          <div className={s.carePreviewHeading}>
            <span className={s.previewStatus} />
            <strong>Morning handoff</strong>
            <small>Care team</small>
          </div>
          <div className={s.careTaskList}>
            {[
              "Review incoming referrals",
              "Prepare visit documents",
              "Brief the care coordinator",
            ].map((text, i) => (
              <div className={s.taskRow} data-complete={i < 2} key={text}>
                <span className={s.taskCheck}>
                  <Check size={9} />
                </span>
                <span>{text}</span>
                {i < 2 && <Portrait agent="milo" size={16} />}
              </div>
            ))}
          </div>
          <PreviewFoot agent="milo">
            3 referrals prepared · ready for review
          </PreviewFoot>
        </>
      ) : tool === "epic" ? (
        <>
          <div className={s.recordPreview}>
            <div className={s.recordCrumb}>
              Referrals <ChevronRight size={10} /> Cardiology
            </div>
            <h4>
              Referral packet <span>#1042</span>
            </h4>

            <div className={s.recordChecks}>
              <span>
                <Check size={12} /> Referral received
              </span>
              <span>
                <Check size={12} /> Visit notes attached
              </span>
              <span>
                <Check size={12} /> Team handoff prepared
              </span>
            </div>
          </div>
          <PreviewFoot agent="milo">
            Prepared by Milo · awaiting team review
          </PreviewFoot>
        </>
      ) : tool === "athena" ? (
        <>
          <div className={s.schedulePreview}>
            <div className={s.scheduleHeading}>
              <strong>Tomorrow’s schedule</strong>
              <span>
                Day <ChevronDownIcon />
              </span>
            </div>
            <div className={s.scheduleColumns}>
              <aside>
                {["9 AM", "10 AM", "11 AM"].map((time) => (
                  <span key={time}>{time}</span>
                ))}
              </aside>
              <div>
                {([
                  ["Follow-up visit", "9:00–9:30", "cleo"],
                  ["New patient intake", "10:00–10:45", "milo"],
                  ["Care team check-in", "11:00–11:15", "sol"],
                ] as const).map(([text, time, agent]) => (
                  <div key={text}>
                    <strong>{text}</strong>
                    <span>{time}</span>
                    <Portrait agent={agent} size={18} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <PreviewFoot agent="pip" aside="3 visits">
            Visit preparation complete
          </PreviewFoot>
        </>
      ) : tool === "eclinicalworks" ? (
        <>
          <div className={s.recordPreview}>
            <div className={s.recordCrumb}>
              Patient chart <ChevronRight size={10} /> Visit preparation
            </div>
            <h4>Pre-visit checklist</h4>
            <div className={s.careTaskList}>
              {[
                "Gather intake documents",
                "Review open requests",
                "Prepare the visit brief",
                "Care team review",
              ].map((text, i) => (
                <div className={s.taskRow} data-complete={i < 3} key={text}>
                  <span className={s.taskCheck}>
                    {i < 3 && <Check size={9} />}
                  </span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <PreviewFoot agent="sage">Updated by Sage · just now</PreviewFoot>
        </>
      ) : tool === "twilio" ? (
        <>
          <div className={s.smsPreviewHeader}>
            <strong>Appointment follow-up</strong>
            <span>SMS</span>
          </div>
          <div className={s.smsPreviewBody}>
            <div>
              Your visit is tomorrow at 9 AM. Reply if you need help preparing.
            </div>
            <small>Draft · waiting for team approval</small>
            <div>Thank you. What should I bring?</div>
          </div>
          <PreviewFoot agent="cleo">
            Cleo is preparing the next reply…
          </PreviewFoot>
        </>
      ) : tool === "pulse" ? (
        <>
          <div className={s.pulseChannel}>
            Care coordination <ChevronDownIcon />
          </div>
          <div className={s.pulsePreview}>
            <Portrait agent="sol" size={28} frame="square" />
            <div>
              <strong>
                Sol <b>AGENT</b>
                <small>9:41 AM</small>
              </strong>
              <p>
                Morning handoff is ready. Three referrals are prepared; two need
                your review.
              </p>
              <span>
                <Check size={11} /> Seen by care team
              </span>
              <small>2 replies · Last reply just now</small>
            </div>
          </div>
          <div className={s.pulseDraft}>
            Message your care team <Plus size={12} />
          </div>
        </>
      ) : (
        <>
          <div className={s.recordPreview}>
            <div className={s.recordCrumb}>
              Eligibility <ChevronRight size={10} /> Coverage inquiry
            </div>
            <h4>Coverage summary</h4>
            <dl className={s.coverageDetails}>
              <div>
                <dt>Member coverage</dt>
                <dd>Active</dd>
              </div>
              <div>
                <dt>Benefit information</dt>
                <dd>Received</dd>
              </div>
              <div>
                <dt>Authorization</dt>
                <dd>Team review</dd>
              </div>
            </dl>
          </div>
          <PreviewFoot agent="rue">
            Routed to the service team · just now
          </PreviewFoot>
        </>
      )}
    </div>
  );
}
function ChevronDownIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="m2 4 3 3 3-3" stroke="currentColor" fill="none" />
    </svg>
  );
}
function Orbit() {
  return (
    <section className={s.orbitScene} data-scene="orbit" data-team="false">
      <div className={`${s.sticky} ${s.orbitSticky}`}>
        <div className={s.orbitHeadings}>
          <Copy
            name="tools"
            title={
              <>
                Real work happens{" "}
                <span className={s.mobileBreak}>in your tools</span>
              </>
            }
            cta={<Cta href="/platform">Explore integrations</Cta>}
          >
            Connect your EHR, scheduling, patient communication, and care-team
            tools. Your agents work across Epic, athenahealth, Twilio, and the
            systems you already use.
          </Copy>
          <Copy
            name="team"
            active={false}
            title={
              <>
                Agents that work{" "}
                <span className={s.mobileBreak}>as a team</span>
              </>
            }
            cta={<Cta>Build your team</Cta>}
          >
            Give every agent a role. They share context, coordinate the next
            step, and keep work moving together.
          </Copy>
        </div>
        <div className={s.orbitCanvas}>
          <svg
            className={s.orbitLines}
            viewBox="0 0 460 330"
            aria-hidden="true"
          >
            <circle cx="230" cy="165" r="150" />
            {orbitNodes.map((n) => (
              <line
                key={n.tool}
                data-orbit-line={n.tool}
                x1="230"
                y1="165"
                x2={230 + n.x}
                y2={165 + n.y}
              />
            ))}
          </svg>
          <div className={s.orbitCore}>
            <div className={s.orbitCoreAgent}>
              <Portrait agent="pip" state="thinking" size={96} studio />
            </div>
            <div className={s.orbitCoreBrand}>
              <Brand word={false} />
            </div>
          </div>
          {orbitNodes.map((n, i) => (
            <div
              key={n.tool}
              className={s.orbitNode}
              data-orbit-node={n.tool}
              style={
                { "--ox": `${n.x}px`, "--oy": `${n.y}px` } as CSSProperties
              }
            >
              <span className={s.orbitTool}>
                <ToolIcon name={n.tool} />
              </span>
              <span className={s.orbitCompanion}>
                <Portrait
                  agent={n.agent}
                  state={i % 3 === 0 ? "working" : "idle"}
                  size={48}
                  studio
                />
              </span>
            </div>
          ))}
          {teamRequests.map((request, i) => (
            <div
              key={request.text}
              className={s.teamRequest}
              data-team-request={i}
              aria-hidden="true"
            >
              <Portrait agent={orbitNodes[request.dot].agent} size={24} />
              <span>{request.text}</span>
              <time>{request.at}</time>
            </div>
          ))}
          {toolOrder.map((tool) => (
            <ToolPreview key={tool} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}
const templates = [
  {
    id: "milo",
    name: "Referral intake",
    description:
      "Turn incoming referrals into a clear next step for your intake team.",
    tools: ["epic", "eclinicalworks"],
  },
  {
    id: "sage",
    name: "Visit preparation",
    description:
      "Gather the documents and open questions your team needs before a visit.",
    tools: ["epic", "athena"],
  },
  {
    id: "cleo",
    name: "Patient follow-up",
    description:
      "Prepare timely follow-ups and keep the next step from getting missed.",
    tools: ["twilio", "mail"],
  },
  {
    id: "sol",
    name: "Care coordination",
    description:
      "Keep handoffs, updates, and shared work moving across your team.",
    tools: ["pulse", "salesforce"],
  },
  {
    id: "pip",
    name: "Scheduling",
    description:
      "Prepare appointment options and keep schedules moving for your team.",
    tools: ["athena", "twilio"],
  },
  {
    id: "rue",
    name: "Member services",
    description:
      "Help members find the next step and prepare requests for your service team.",
    tools: ["availity", "salesforce"],
  },
  {
    id: "kit",
    name: "Morning handoff",
    description:
      "Bring open questions, updates, and next steps into one clear team summary.",
    tools: ["epic", "pulse"],
  },
  {
    id: "wren",
    name: "Document coordination",
    description:
      "Organize incoming documents and flag what’s missing before the next handoff.",
    tools: ["eclinicalworks", "epic"],
  },
] as const;
function Templates() {
  return (
    <section id="templates" className={s.templates}>
      <div className={s.measure}>
        <header className={s.templatesHeader}>
          <div>
            <h2>Start with a teammate</h2>
            <p>
              Meet agents for referral intake, visit preparation, patient
              follow-up, and the work that connects your care team.
            </p>
          </div>
          <Cta>Explore all agents</Cta>
        </header>
        <div className={s.templateGrid}>
          {templates.map((t, i) => (
            <Link
              href={`/agents/studio?agent=${t.id}`}
              key={t.name}
              className={s.templateCard}
              data-template={i}
            >
              <div className={s.templateTop}>
                <Portrait agent={t.id} size={42} frame="square" studio />
                <span className={s.templateAdd}>
                  <Plus size={13} />
                </span>
              </div>
              <div className={s.templateDescription}>
                <h3>{t.name}</h3>
                <p>{t.description}</p>
              </div>
              <div className={s.templateTools}>
                {t.tools.map((n) => (
                  <span key={n}>
                    <ToolIcon name={n} />
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
function Stories() {
  const featured = customerStories[1];
  return (
    <section id="stories" className={s.stories}>
      <header>
        <h2>What people are saying</h2>
      </header>
      <div className={s.featuredStory}>
        <div className={s.storyPortrait}>
          <Image
            src={adityaPortrait}
            alt="Aditya Bansod"
            width={300}
            height={300}
          />
        </div>
        <figure>
          <blockquote cite={featured.source}>
            “It adapts to our workflows, <strong>scales with our needs,</strong>{" "}
            and helps us deliver for providers and patients faster than ever.”
          </blockquote>
          <figcaption>
            <div>
              <Image
                className={s.mobileStoryPortrait}
                src={adityaPortrait}
                alt=""
                width={64}
                height={64}
              />
              <strong>{featured.name}</strong>
              <span>{featured.role}</span>
            </div>
            <span className={s.customerWordmark}>Luma Health</span>
            <a href={featured.source}>
              Read the customer story <ArrowRight size={15} />
            </a>
          </figcaption>
        </figure>
      </div>
      <div
        className={s.storyCarousel}
        tabIndex={0}
        aria-label="Customer stories"
      >
        <div className={s.storyTrack}>
          {[0, 1].map((copy) => (
            <div
              className={s.storySet}
              key={copy}
              aria-hidden={copy === 1 || undefined}
            >
              {[...customerStories, ...customerStories].map((story, i) => (
                <figure
                  key={`${story.name}-${i}`}
                  className={s.storyCard}
                  aria-hidden={i >= 2 || undefined}
                >
                  <figcaption>
                    <Image
                      src={i % 2 === 0 ? benPortrait : adityaPortrait}
                      alt=""
                      width={40}
                      height={40}
                    />
                    <div>
                      <strong>{story.name}</strong>
                      <span>{story.role}</span>
                    </div>
                    <Layers2 size={20} />
                  </figcaption>
                  <blockquote cite={story.source}>“{story.quote}”</blockquote>
                  <a
                    href={story.source}
                    tabIndex={copy === 1 || i >= 2 ? -1 : undefined}
                  >
                    {story.link} <ArrowRight size={12} />
                  </a>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Closing() {
  const base = useContext(Assets);
  return (
    <section className={s.closing} data-reveal-group>
      <div className={s.closingArtwork}>
        <img
          src={`${base}/mountains-clean.png`}
          alt=""
          width="1672"
          height="940"
          loading="lazy"
        />
        <div className={s.mountainAgent}>
          <AgentCharacter agent="pip" size={220} decorative />
        </div>
      </div>
      <div className={s.closingGradient} />
      <div className={s.closingCopy} data-reveal>
        <h2>Let’s fly</h2>
        <Cta large arrow>
          Meet your team
        </Cta>
      </div>
    </section>
  );
}
export function AgentsLanding({
  className,
  assetBase,
}: {
  className: string;
  assetBase: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const surface = root.current;
    const viewport = surface?.closest<HTMLElement>("[data-agents-experience]");
    if (surface && viewport) return mountLanding(viewport, surface);
  }, []);
  return (
    <Assets.Provider value={assetBase}>
      <div
        ref={root}
        className={`${s.experience} ${className}`}
        data-agents-landing
      >
        <a className={s.skipLink} href="#templates">
          Skip animations to explore agents
        </a>
        <main>
          <Hero />
          <div className={s.following}>
            <Phone />
            <Computer />
            <Orbit />
            <Templates />
            <Stories />
            <Closing />
          </div>
        </main>
      </div>
    </Assets.Provider>
  );
}
