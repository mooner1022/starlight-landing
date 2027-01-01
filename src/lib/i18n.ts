import { page } from '$app/state';
import type { Channel } from '#lib/versions.ts';
import type { DocCategory, DocSection } from '#lib/docs/types.ts';

export type Locale = 'ko' | 'en';

/** Plugins shown on the landing page; each has an icon in `assets/landing/plugins`. */
export type PluginId = 'discord' | 'ide' | 'webserver' | 'mcp';

const ko = {
	meta: {
		title: 'StarLight — 폰에서 만드는 메신저 챗봇',
		description:
			'StarLight는 자바스크립트로 메신저 챗봇을 만들고 돌리는 안드로이드 앱이에요. 무료 오픈소스예요.',
		privacyTitle: '개인정보 처리방침 — StarLight'
	},
	nav: {
		skip: '본문으로 건너뛰기',
		home: 'StarLight 홈',
		features: '기능',
		code: '코드',
		plugins: '플러그인',
		download: '다운로드',
		docs: '문서',
		switchLang: 'EN',
		switchLangLabel: 'View in English',
		toLight: '라이트 모드로 전환',
		toDark: '다크 모드로 전환'
	},
	hero: {
		title: ['메신저 챗봇 개발,', '폰 하나로'],
		lead: '자바스크립트로 봇을 만들고 바로 돌리는 안드로이드 앱이에요.',
		apk: 'APK 내려받기',
		play: 'Google Play에서 받기',
		unavailable: 'GitHub에서 받기',
		latest: '최신 버전',
		note: '플러그인은 APK 버전에서만 쓸 수 있어요.',
		editorAlt: 'StarLight 코드 에디터에서 하늘섬 봇의 자바스크립트 코드를 연 화면',
		trigger: '섬',
		replyAlt: '하늘섬 봇이 답장으로 보낸 그림. 구름 사이에 뜬 섬에 나무와 밭이 있어요.'
	},
	features: {
		ai: {
			title: ['봇 만들기,', 'AI에게 맡겨도 돼요'],
			body: ['만들고 싶은 봇을 말해 보세요.', '오류 수정과 테스트까지 이어서 해요.'],
			alt: 'StarLight AI 화면. 무엇을 만들어 볼까요라는 입력창 아래에 지난 대화가 있어요.',
			label: '이렇게 부탁해 보세요',
			requests: ['매일 아침 날씨를 알려 줘', '이 오류 좀 고쳐 줘']
		},
		test: {
			title: ['채팅방에 보내기 전에', '먼저 시험해요'],
			body: ['디버그 룸에서 봇과 대화해 보세요.', '다른 사람에게는 보이지 않아요.'],
			alt: '디버그 룸에서 하늘섬 봇에게 메시지를 보내고 글과 그림으로 답장을 받은 화면',
			label: '상황을 바꿔 가며 시험할 수 있어요',
			conditions: [
				{ name: '방 이름', value: '디버그룸' },
				{ name: '보낸 사람', value: 'debug_sender' },
				{ name: '단체 채팅', value: '켜짐' }
			]
		},
		manage: {
			title: ['봇이 여러 개여도', '따로 켜고 꺼요'],
			body: ['프로젝트마다 스위치가 있어요.', '로그와 오류는 홈 화면에 모여요.'],
			alt: '프로젝트 목록. 봇 다섯 개가 실행 중이고 저마다 스위치가 켜져 있어요.',
			label: '눌러 보세요',
			on: '실행 중',
			off: '꺼짐'
		}
	},
	code: {
		title: '쓰던 메신저봇 코드도 돌아가요',
		body: '익숙한 방식을 고르면 돼요.',
		styles: [
			{
				name: 'StarLight',
				code: 'export function onMessage(event) {\n  if (event.message === "/핑") {\n    event.room.send("퐁!");\n  }\n}'
			},
			{
				name: '메신저봇 레거시',
				code: 'function response(\n  room, msg, sender, isGroupChat, replier\n) {\n  if (msg === "/핑") {\n    replier.reply("퐁!");\n  }\n}'
			},
			{
				name: '메신저봇 API2',
				code: 'const bot = BotManager.getCurrentBot();\n\nbot.addListener(Event.MESSAGE, (msg) => {\n  if (msg.content === "/핑") {\n    msg.reply("퐁!");\n  }\n});'
			}
		],
		engine: {
			title: '직접 만든 자바스크립트 엔진 NeonJS',
			body: 'ECMAScript 2025 문법과 import, fetch를 쓸 수 있고, Rhino 1.7보다 약 1.8배 빨라요.',
			measured: 'Android 에뮬레이터, 기본 모드에서 컴파일된 Rhino와 비교',
			docs: 'NeonJS 문서 보기'
		}
	},
	plugins: {
		title: '없는 기능은 플러그인으로',
		items: [
			{ id: 'discord', name: 'Discord', body: '디스코드 서버의 메시지도 받아요' },
			{ id: 'ide', name: 'Web IDE', body: 'PC 브라우저에서 봇을 편집해요' },
			{ id: 'webserver', name: 'Web Server', body: '웹훅 같은 HTTP 요청을 처리해요' },
			{ id: 'mcp', name: 'MCP Server', body: 'Claude Code 같은 AI 도구와 이어요' }
		] satisfies { id: PluginId; name: string; body: string }[],
		note: '플러그인은 APK 버전에서 쓸 수 있어요. Kotlin으로 직접 만들 수도 있어요.',
		store: '플러그인 모두 보기',
		docs: '개발 문서 보기'
	},
	openSource: {
		title: '코드는 모두 공개돼 있어요',
		body: 'GPL\u2060-\u20603.0 오픈소스예요. 버그 제보와 PR을 환영해요.',
		github: 'GitHub에서 보기'
	},
	download: {
		title: '첫 봇을 만들어 보세요',
		lead: 'Android 8.0 이상에서 무료로 쓸 수 있어요.',
		apk: {
			title: 'APK',
			body: '모든 기능을 쓸 수 있는 버전이에요. 플러그인도 설치할 수 있어요.'
		},
		play: {
			name: 'Google Play',
			body: 'Google 정책에 맞추느라 플러그인을 비롯한 일부 기능이 빠져 있어요. 업데이트는 Google\u00a0Play가 맡아요.',
			get: 'Google Play에서 받기'
		},
		both: '두 버전을 한 기기에 함께 설치할 수는 없어요.',
		channels: {
			release: { name: '정식', body: '안정 빌드' },
			beta: { name: '베타', body: '새 기능을 먼저 받는 빌드' },
			snapshot: { name: '스냅샷', body: '개발 중인 빌드, 불안정할 수 있어요' }
		} satisfies Record<Channel, { name: string; body: string }>,
		recommended: '추천',
		get: '내려받기',
		guide: '설치와 첫 봇 만들기 안내',
		unavailable: '버전 정보를 불러오지 못했어요.',
		changelogTitle: '최근 변경 사항',
		changelogAll: '전체 변경 이력',
		changelogNote: '',
		changelogUnavailable: '변경 사항을 불러오지 못했어요.'
	},
	dialog: {
		chooseTitle: '버전 선택',
		chooseLead: '설치할 빌드를 골라 주세요.',
		download: '내려받기',
		cancel: '취소',
		title: '다운로드가 시작됐어요',
		retryBefore: '자동으로 시작되지 않았다면 ',
		retryLink: '여기',
		retryAfter: '를 눌러 주세요.',
		installHint: "설치할 때 '출처를 알 수 없는 앱 설치'를 허용해야 할 수 있어요. Google Play 판과는 한 기기에 함께 설치할 수 없어요.",
		close: '확인'
	},
	footer: {
		licenseBefore: '소스 코드는 ',
		licenseMiddle: ', 웹사이트 콘텐츠는 ',
		licenseAfter: ' 라이선스를 따라요.',
		privacy: '개인정보 처리방침',
		websiteSource: '웹사이트 소스'
	},
	privacy: {
		eyebrow: '개인정보 처리방침',
		title: '앱의 개인정보 사용에 관한 내용',
		body: 'StarLight는 사용자의 개인정보를 수집하지 않으며, 개발자의 서버로 데이터를 보내지 않습니다. 이 방침은 StarLight 앱(Google Play 판과 GitHub 판)이 데이터를 다루는 방식을 설명합니다.',
		effective: '시행일: 2026년 11월 6일',
		sections: [
			{
				title: '메시지와 알림',
				body: [
					'봇이 메시지를 받을 수 있도록 알림 접근 권한으로 메신저 앱의 알림을 읽습니다. 설정에서 켠 경우에는 다른 앱의 알림도 읽습니다.',
					'알림의 내용은 기기 안에서 사용자의 봇 프로젝트로 전달되며, StarLight는 이를 개발자의 서버로 보내지 않습니다.'
				]
			},
			{
				title: '기기에 저장하는 데이터',
				body: [
					'프로젝트, 로그, 설정, AI 대화 기록은 기기에만 저장합니다. GitHub 판은 내장 저장소의 StarLight 폴더에, Google Play 판은 앱 전용 폴더에 저장합니다.',
					'AI 서비스의 API 키와 로그인 토큰은 Android Keystore의 키로 암호화해 앱 전용 저장소에 보관합니다.'
				]
			},
			{
				title: 'AI 기능 (선택)',
				body: [
					'StarLight AI를 사용하면 대화 내용, 첨부한 파일, 에이전트가 작업 중에 읽은 프로젝트 파일과 로그가 사용자가 연결한 AI 서비스(Anthropic, OpenAI, ChatGPT 계정, Google Gemini, OpenRouter, 사용자가 지정한 OpenAI 호환 서버)로 전송됩니다. 전송된 데이터는 해당 서비스의 개인정보 처리방침과 이용 약관을 따릅니다.',
					'에이전트가 웹 페이지를 읽을 때는 기기가 그 페이지에 직접 접속합니다. AI 기능을 사용하지 않으면 이러한 전송은 일어나지 않습니다.'
				]
			},
			{
				title: '앱이 접속하는 서버',
				body: [
					'GitHub 판은 새 버전과 변경 사항을 확인하고 플러그인 스토어의 목록과 플러그인 파일을 받기 위해 GitHub에 접속합니다. 이 요청에는 사용자의 데이터를 담지 않습니다.',
					'Google Play 판은 이 서버에 접속하지 않으며, 업데이트는 Google Play를 통해 이루어집니다.'
				]
			},
			{
				title: '스크립트와 플러그인',
				body: [
					'사용자가 작성하거나 설치한 스크립트와 플러그인은 인터넷에 접속하거나 데이터를 다룰 수 있습니다. 그 동작은 스크립트 작성자와 플러그인 개발자가 정하며, 이 방침의 범위에 포함되지 않습니다.'
				]
			},
			{
				title: '분석, 광고, 오류 보고',
				body: [
					'StarLight에는 분석 도구, 광고, 사용자 추적 기능이 없습니다.',
					'앱에 오류가 나면 오류 보고를 기기에 표시하며, 사용자가 직접 공유할 때만 기기 밖으로 전송됩니다.'
				]
			}
		],
		contactBefore: '개인정보와 관련한 문의는 ',
		contactLink: 'GitHub 이슈',
		contactAfter: '로 남겨 주세요.',
		back: '홈으로'
	},
	docs: {
		title: '문서',
		metaSuffix: 'StarLight 문서',
		navLabel: '문서 목차',
		search: '문서 검색',
		noResults: '일치하는 문서가 없어요.',
		onThisPage: '이 페이지에서',
		prev: '이전',
		next: '다음',
		edit: 'GitHub에서 이 문서 수정하기',
		fallback: '',
		copy: '복사',
		copied: '복사됨',
		categoryLabel: '문서 분류',
		categories: {
			app: '앱 사용법',
			neonjs: 'NeonJS',
			plugins: '플러그인 개발'
		} satisfies Record<DocCategory, string>,
		sections: {
			start: '시작하기',
			guides: '가이드',
			reference: '레퍼런스',
			sdk: 'SDK'
		} satisfies Record<DocSection, string>,
		sdk: {
			title: '최신 SDK',
			channel: '정식',
			channelNote: 'StarLight 1.2.0 기준이에요. StarLight 1.2.0에는 PluginCore 1.2.0이 들어 있고, Google Play 판은 플러그인을 불러오지 않아요.',
			preparing: '준비 중',
			download: '내려받기',
			plugincore: '플러그인 기본 클래스, 이벤트, 프로젝트, 위젯 API',
			configdsl: '플러그인 설정 화면을 만드는 DSL',
			bundled: 'PluginCore와 함께 배포',
			notice: 'SDK 파일 배포는 아직 준비 중이에요. 지금은 StarLight 저장소에서 직접 빌드해 주세요.'
		}
	}
};

export type Messages = typeof ko;

const en: Messages = {
	meta: {
		title: 'StarLight — Build messenger chatbots on your phone',
		description:
			'StarLight is a free, open source Android app for writing and running messenger chatbots in JavaScript.',
		privacyTitle: 'Privacy Policy — StarLight'
	},
	nav: {
		skip: 'Skip to content',
		home: 'StarLight home',
		features: 'Features',
		code: 'Code',
		plugins: 'Plugins',
		download: 'Download',
		docs: 'Docs',
		switchLang: '한국어',
		switchLangLabel: '한국어로 보기',
		toLight: 'Switch to light mode',
		toDark: 'Switch to dark mode'
	},
	hero: {
		title: ['Build messenger chatbots', 'on your phone'],
		lead: 'An Android app for writing bots in JavaScript and running them right away.',
		apk: 'Download the APK',
		play: 'Get it on Google Play',
		unavailable: 'Get it on GitHub',
		latest: 'Latest version',
		note: 'Plugins only work in the APK version.',
		editorAlt: 'The StarLight code editor showing the JavaScript of the Haneulseom bot',
		trigger: '섬',
		replyAlt: 'A picture the Haneulseom bot sent as a reply: a floating island with trees and fields among clouds.'
	},
	features: {
		ai: {
			title: ['Let an AI', 'build the bot'],
			body: ['Say what kind of bot you want.', 'It fixes errors and tests the bot too.'],
			alt: 'The StarLight AI screen, with a prompt field above earlier conversations',
			label: 'Ask for things like',
			requests: ['Post the weather every morning', 'Fix this error for me']
		},
		test: {
			title: ['Try it before', 'it joins a chat'],
			body: ['Talk to your bot in the debug room.', 'Nobody else sees the messages.'],
			alt: 'The debug room, where the Haneulseom bot answered messages with text and a picture',
			label: 'Change the setting and try again',
			conditions: [
				{ name: 'Room name', value: '디버그룸' },
				{ name: 'Sender', value: 'debug_sender' },
				{ name: 'Group chat', value: 'On' }
			]
		},
		manage: {
			title: ['Many bots,', 'separate switches'],
			body: ['Turn every project on or off by itself.', 'Logs and errors are on the home screen.'],
			alt: 'The project list: five bots are running, each with its switch turned on',
			label: 'Try the switches',
			on: 'Running',
			off: 'Off'
		}
	},
	code: {
		title: 'Your MessengerBot code runs too',
		body: 'Pick the style you know.',
		styles: [
			{
				name: 'StarLight',
				code: 'export function onMessage(event) {\n  if (event.message === "/ping") {\n    event.room.send("pong!");\n  }\n}'
			},
			{
				name: 'MessengerBot legacy',
				code: 'function response(\n  room, msg, sender, isGroupChat, replier\n) {\n  if (msg === "/ping") {\n    replier.reply("pong!");\n  }\n}'
			},
			{
				name: 'MessengerBot API2',
				code: 'const bot = BotManager.getCurrentBot();\n\nbot.addListener(Event.MESSAGE, (msg) => {\n  if (msg.content === "/ping") {\n    msg.reply("pong!");\n  }\n});'
			}
		],
		engine: {
			title: 'NeonJS, our own JavaScript engine',
			body: 'It supports ECMAScript 2025, import and fetch, and runs about 1.8× as fast as Rhino 1.7.',
			measured: 'Against compiled Rhino on an Android emulator, in the default mode',
			docs: 'Read the NeonJS docs'
		}
	},
	plugins: {
		title: 'Add what’s missing with plugins',
		items: [
			{ id: 'discord', name: 'Discord', body: 'Receive messages from Discord servers' },
			{ id: 'ide', name: 'Web IDE', body: 'Edit your bots in a PC browser' },
			{ id: 'webserver', name: 'Web Server', body: 'Handle HTTP requests such as webhooks' },
			{ id: 'mcp', name: 'MCP Server', body: 'Connect AI tools such as Claude Code' }
		],
		note: 'Plugins work in the APK version. You can also write your own in Kotlin.',
		store: 'See all plugins',
		docs: 'Read the developer docs'
	},
	openSource: {
		title: 'All of the code is public',
		body: 'StarLight is open source under GPL\u2060-\u20603.0. Bug reports and pull requests are welcome.',
		github: 'View on GitHub'
	},
	download: {
		title: 'Make your first bot',
		lead: 'Free, for Android 8.0 and newer.',
		apk: {
			title: 'APK',
			body: 'The version with every feature, plugins included.'
		},
		play: {
			name: 'Google Play',
			body: 'Google’s rules leave out some features, such as plugins. Google Play keeps it up to date.',
			get: 'Get it on Google Play'
		},
		both: 'The two versions can’t be installed on the same device.',
		channels: {
			release: { name: 'Release', body: 'Stable build' },
			beta: { name: 'Beta', body: 'New features land here first' },
			snapshot: { name: 'Snapshot', body: 'In development, may be unstable' }
		},
		recommended: 'Recommended',
		get: 'Download',
		guide: 'How to install and make a first bot',
		unavailable: 'Could not load version info.',
		changelogTitle: 'Recent changes',
		changelogAll: 'Full changelog',
		changelogNote: 'The changelog is written in Korean.',
		changelogUnavailable: 'Could not load the changelog.'
	},
	dialog: {
		chooseTitle: 'Choose a version',
		chooseLead: 'Pick the build you want to install.',
		download: 'Download',
		cancel: 'Cancel',
		title: 'Your download has started',
		retryBefore: "If it didn't start automatically, ",
		retryLink: 'click here',
		retryAfter: '.',
		installHint: 'You may need to allow installing apps from unknown sources. It can’t be installed alongside the Google Play build.',
		close: 'OK'
	},
	footer: {
		licenseBefore: 'Source code is licensed under ',
		licenseMiddle: ' and site content under ',
		licenseAfter: '.',
		privacy: 'Privacy policy',
		websiteSource: 'Website source'
	},
	privacy: {
		eyebrow: 'Privacy policy',
		title: 'How the app handles personal information',
		body: 'StarLight does not collect personal information or send data to the developer’s servers. This policy describes how the StarLight app (the Google Play and GitHub builds) handles data.',
		effective: 'Effective November 6, 2026',
		sections: [
			{
				title: 'Messages and notifications',
				body: [
					'To let bots receive messages, StarLight reads messenger notifications with notification access. If you turn it on in the settings, it also reads other apps’ notifications.',
					'Notification content is passed to your bot projects on the device, and StarLight does not send it to the developer’s servers.'
				]
			},
			{
				title: 'Data stored on the device',
				body: [
					'Projects, logs, settings and AI conversations are stored only on the device: in the StarLight folder of the internal storage for the GitHub build, and in the app-specific folder for the Google Play build.',
					'API keys and sign-in tokens for AI services are encrypted with a key in the Android Keystore and kept in the app’s private storage.'
				]
			},
			{
				title: 'AI features (optional)',
				body: [
					'When you use StarLight AI, your conversation, the files you attach, and the project files and logs the agent reads while working are sent to the AI service you connect (Anthropic, OpenAI, a ChatGPT account, Google Gemini, OpenRouter or an OpenAI-compatible server you specify). That data is subject to the service’s privacy policy and terms.',
					'When the agent reads a web page, the device connects to that page directly. If you don’t use the AI features, none of this is sent.'
				]
			},
			{
				title: 'Servers the app connects to',
				body: [
					'The GitHub build connects to GitHub to check for new versions and changelogs, and to get the plugin store’s list and plugin files. These requests carry none of your data.',
					'The Google Play build doesn’t connect to these servers; Google Play handles its updates.'
				]
			},
			{
				title: 'Scripts and plugins',
				body: [
					'Scripts you write and plugins you install can connect to the internet and handle data. What they do is up to their authors and is outside the scope of this policy.'
				]
			},
			{
				title: 'Analytics, ads and error reports',
				body: [
					'StarLight has no analytics, ads or user tracking.',
					'When the app runs into an error, it shows the error report on the device. The report leaves the device only if you share it.'
				]
			}
		],
		contactBefore: 'For questions about privacy, open a ',
		contactLink: 'GitHub issue',
		contactAfter: '.',
		back: 'Back to home'
	},
	docs: {
		title: 'Docs',
		metaSuffix: 'StarLight docs',
		navLabel: 'Docs navigation',
		search: 'Search docs',
		noResults: 'No pages match.',
		onThisPage: 'On this page',
		prev: 'Previous',
		next: 'Next',
		edit: 'Edit this page on GitHub',
		fallback: 'This page is only available in Korean for now.',
		copy: 'Copy',
		copied: 'Copied',
		categoryLabel: 'Docs categories',
		categories: {
			app: 'Using the app',
			neonjs: 'NeonJS',
			plugins: 'Plugin development'
		},
		sections: {
			start: 'Getting started',
			guides: 'Guides',
			reference: 'Reference',
			sdk: 'SDK'
		},
		sdk: {
			title: 'Latest SDK',
			channel: 'Release',
			channelNote: 'Based on StarLight 1.2.0, which ships PluginCore 1.2.0. The Google Play build doesn’t load plugins.',
			preparing: 'Coming soon',
			download: 'Download',
			plugincore: 'Plugin base class, events, projects and widget APIs',
			configdsl: 'DSL for plugin settings screens',
			bundled: 'Released with PluginCore',
			notice: 'SDK downloads are not hosted yet. For now, build them from the StarLight repository.'
		}
	}
};

const messages: Record<Locale, Messages> = { ko, en };

/** The locale of the current page, derived from the optional `[[lang]]` route segment. */
export function getLocale(): Locale {
	return page.params.lang === 'en' ? 'en' : 'ko';
}

export function getMessages(): Messages {
	return messages[getLocale()];
}
