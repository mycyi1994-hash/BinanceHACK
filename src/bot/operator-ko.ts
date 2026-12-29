// What whoever runs the bot hears from it, in Korean: what has happened, and what it means for them. In
// English each of these stands where it is reported, and by those words it is found here. A test looks
// that none is missing.

const NOTHING = '하실 일은 없습니다.';
const CODE = '봇 코드의 문제일 수 있습니다. 자꾸 오면 아래 영어 문장을 개발자에게 보내세요.';
const DISK = '호스트에서 /data 볼륨이 연결되어 있는지, 자리가 남아 있는지 확인하세요.';

const SAID: Record<string, [what: string, so: string]> = {
  'A message could not be answered': ['메시지 하나에 답하지 못했습니다', `그 사람이 다시 보내면 답합니다. ${CODE}`],
  'A message could not be delivered yet. It is tried again': ['메시지 하나가 아직 전해지지 않았습니다', `봇이 다시 보냅니다. ${NOTHING}`],
  'Telegram refuses a message': ['텔레그램이 메시지 하나를 받지 않았습니다', CODE],
  'A phone got no answer': ['폰 화면 하나가 답을 받지 못했습니다', CODE],
  'Something went wrong inside the bot': ['봇 안에서 예상하지 못한 일이 생겼습니다', CODE],
  'The web server has trouble': ['폰 화면을 보여 주는 서버에 문제가 있습니다', CODE],
  'The alerts and schedules of one person could not be checked': ['한 사람의 알림과 예약 구매를 확인하지 못했습니다', CODE],
  'The deposit of one person could not be told': ['한 사람에게 입금을 알리지 못했습니다', CODE],
  'Prices and schedules could not be checked': ['가격과 예약 구매를 확인하지 못했습니다', CODE],
  'What waits for its chat could not be tried again': ['기다리던 메시지를 다시 보내지 못했습니다', CODE],
  'Old orders could not be taken out': ['오래된 주문을 지우지 못했습니다', CODE],
  'What the bot knows could not be saved': ['봇이 아는 것을 저장하지 못했습니다', `${DISK} 봇은 기억하고 있는 것으로 계속하고 1분마다 다시 저장합니다. 그 전에 봇을 다시 시작하면 그사이의 주문과 알림을 잃습니다.`],
  'What the bot knows is saved again': ['봇이 아는 것을 다시 저장합니다', ''],
  'The copy of the data file could not be renewed': ['데이터 파일의 사본을 새로 만들지 못했습니다', DISK],
  'The data file could not be read': ['데이터 파일을 읽지 못해서 사본으로 계속합니다', '사본은 길어야 하루 전 것이라, 그 뒤에 사람들이 정한 것은 빠졌습니다. 사람들의 돈은 그대로입니다.'],
  'The clock of this server is wrong': ['서버의 시계가 맞지 않습니다', '폰들이 이 시계를 따르는데 거래는 1분만 유효해서, 거래가 실패합니다. 서버를 다시 시작해 보고, 그래도 같으면 호스트에 알리세요.'],
  'A second program uses this bot’s token': ['다른 프로그램이 이 봇의 토큰을 쓰고 있습니다', '메시지가 둘 중 한쪽으로만 갑니다. 다른 쪽을 끄세요. 켠 적이 없다면 누군가 토큰을 가져간 것입니다. @BotFather에게 /revoke를 보내 새 토큰을 받고 BOT_TOKEN을 바꾸세요.'],
  'Telegram does not know that the address of the phone screens belongs to this bot, so nobody is signed in there': ['텔레그램이 이 봇의 화면 주소를 모릅니다', '그래서 화면을 열어도 누구인지 알 수 없습니다. @BotFather에게 /setdomain을 보내고, 이 봇을 고른 뒤 그 주소를 보내세요.'],
  'The bot’s page in Telegram is not set in full yet': ['텔레그램에 보이는 봇 소개를 아직 다 바꾸지 못했습니다', `한 시간마다 다시 합니다. ${NOTHING} 끝나면 알려 드립니다.`],
  'The bot’s page in Telegram is set in full now': ['텔레그램에 보이는 봇 소개를 다 바꿨습니다', ''],
  'The button next to the message box still opens an old address in some chats': ['몇몇 채팅의 앱 버튼이 아직 옛 주소를 엽니다', `한 시간마다 다시 고칩니다. ${NOTHING} 끝나면 알려 드립니다.`],
  'The button next to the message box opens the new address in every chat now': ['이제 모든 채팅의 앱 버튼이 새 주소를 엽니다', ''],
  'How many others put money in cannot be counted': ['돈을 넣은 다른 이용자가 몇 명인지 셀 수 없습니다', `공개 서버가 답하지 않습니다. 다시 셀 때까지는 시간과 금액만 보고, 알기 어렵다는 말은 아무에게도 하지 않습니다. ${NOTHING} 끝나면 알려 드립니다.`],
  'How many others put money in is counted again': ['돈을 넣은 다른 이용자가 몇 명인지 다시 셉니다', NOTHING],
  'No public node tells who put money in': ['누가 돈을 넣었는지 알려 주는 공개 서버가 없습니다', `지난 몇 주 것까지 아는 공개 서버는 하나뿐인데, 답하지 않습니다. 답할 때까지는 확실한 사람만 세고, 그것으로 정할 수 없으면 모른다고 말합니다. ${NOTHING} 끝나면 알려 드립니다.`],
  'It is known again who put money in': ['누가 돈을 넣었는지 다시 압니다', NOTHING],
  'The clock of this server is right again': ['서버의 시계가 다시 맞습니다', ''],
  'AnomaPay’s settings are in order again': ['AnomaPay의 설정이 다시 정상입니다', ''],
  'How many others put money in could not be looked after': ['돈을 넣은 다른 이용자를 세는 일이 잘못됐습니다', CODE],
  'Accounts could not be read': ['계좌를 읽지 못했습니다', `곧 다시 읽습니다. ${NOTHING}`],
  'Deposit addresses could not be read': ['입금 주소를 읽지 못했습니다', `곧 다시 읽습니다. ${NOTHING}`],
  'AnomaPay’s reading server does not show all of an account': ['AnomaPay 서버가 한 계좌를 전부 보여 주지 않습니다', `채팅에는 마지막으로 읽은 잔고가 계속 나옵니다. ${NOTHING} 하루가 지나도 그대로면 적은 쪽을 맞는 것으로 봅니다.`],
  'AnomaPay’s reading server shows all of every account again': ['AnomaPay 서버가 다시 모든 계좌를 전부 보여 줍니다', ''],
  'AnomaPay’s settings could not be renewed': ['AnomaPay의 설정을 새로 받지 못했습니다', `받아 둔 설정으로 계속합니다. ${NOTHING}`],
  'AnomaPay’s list of coins could not be read from here. The bot goes on with the one it has, so it does not know coins that were added since': ['여기서는 AnomaPay의 코인 목록을 읽을 수 없습니다', '받아 둔 목록으로 계속합니다. 그 뒤에 추가된 코인만 모릅니다. 서버가 미국에 있으면 이렇게 되니, 호스트에서 지역을 확인하세요.'],
  'AnomaPay has switched BNB Chain off. People see what they have, but cannot trade until it is back': ['AnomaPay가 BNB Chain을 멈춰 두었습니다', `사람들은 잔고를 볼 수 있지만, 다시 켜질 때까지 거래할 수 없습니다. ${NOTHING}`],
  'AnomaPay’s contracts could not be looked at': ['AnomaPay의 컨트랙트를 확인하지 못했습니다', CODE],
  'Anoma has stopped AnomaPay’s contract': ['Anoma가 AnomaPay의 컨트랙트를 멈췄습니다', `다시 돌 때까지 아무도 거래하거나 보내거나 돈을 넣을 수 없습니다. 사람들의 돈은 그대로 있습니다. ${NOTHING}`],
  'AnomaPay’s contract runs again': ['AnomaPay의 컨트랙트가 다시 돕니다', ''],
  'Anoma has put another program behind AnomaPay’s contracts': ['Anoma가 AnomaPay 컨트랙트의 프로그램을 바꿨습니다', '이 버전은 그 전 프로그램에 맞춰 만들었습니다. AnomaEASY의 새 버전이 있는지 보세요. 컴퓨터에 코드가 있으면 check:chain 검사로 확인할 수 있습니다. 첫 줄은 이때 반드시 실패로 나오고, 나머지 줄이 아직 맞는지 알려 줍니다.'],
  'Behind AnomaPay’s contracts stand the programs that this version was made for': ['AnomaPay 컨트랙트의 프로그램이 이 버전에 맞는 것으로 돌아왔습니다', ''],
  'AnomaPay names contracts that this version does not know. Every phone asks before it signs for them. Look for a new version of AnomaEASY': ['AnomaPay의 컨트랙트가 바뀌었습니다', '폰은 승인하기 전에 사람에게 먼저 물어봅니다. AnomaEASY의 새 버전이 나왔는지 확인하세요.'],
  'Claude, the helper for sentences, does not answer': ['문장을 읽어 주는 Claude가 응답하지 않습니다', '봇은 스스로 읽을 수 있는 문장만 알아듣습니다. 계속되면 ANTHROPIC_API_KEY와 남은 금액을 확인하세요.'],
  'The gas helper could not pay a fee': ['첫 수수료를 대신 내지 못했습니다', '그 사람의 폰에는 직접 BNB를 보내는 방법이 나옵니다.'],
  'The gas helper pays nothing for now': ['첫 수수료를 대신 내는 일을 잠시 멈췄습니다', `BNB Chain의 수수료가 평소보다 훨씬 비싸거나, 공개 서버가 틀린 값을 알려 줬습니다. ${NOTHING}`],
  'The gas helper has given all it may in one day': ['오늘 대신 낼 수 있는 수수료를 다 썼습니다', `내일 다시 냅니다. ${NOTHING}`],
  'The gas helper has BNB for no more than ten people': ['대신 낼 BNB가 열 사람 몫도 남지 않았습니다', '수수료를 내는 주소로 BNB를 조금 보내세요.'],
};

/** Whom the bot depends on, and what waits while they do not answer. */
const WHO: Record<string, [name: string, waits: string]> = {
  Telegram: ['텔레그램', ''],
  'the price list (DexScreener)': ['가격표(DexScreener)', '가격 알림과 손절선, 주문이 기다립니다.'],
  "AnomaPay's reading server": ['AnomaPay의 읽기 서버', '들어오고 나간 돈은 다시 답이 오면 알립니다.'],
  'the public nodes of BNB Chain': ['BNB Chain의 공개 서버', '입금 주소에 온 돈은 다시 답이 오면 알립니다.'],
};
const about = (who: string) => WHO[who] ?? [who, ''];

/** What holds a name or a number. */
const FORMS: Array<[RegExp, (named: string, why: string) => [what: string, so: string]]> = [
  [/^No answer from (.+) for ten minutes$/, (who) => [`${about(who)[0]}에서 10분째 답이 없습니다`, `${about(who)[1]} ${NOTHING} 끝나면 알려 드립니다.`.trim()]],
  [/^There are answers again from (.+)$/, (who, why) => {
    const [, n, unit] = /(\d+) (minutes|hours)/.exec(why) ?? [];
    return [`${about(who)[0]}에서 다시 답이 옵니다`, `${n ? `${n}${unit === 'hours' ? '시간' : '분'} 동안 답이 없었습니다. ` : ''}밀린 것은 저절로 나갑니다. ${NOTHING}`];
  }],
  [/^No price for (.+) for ten minutes$/, (coins) => [`가격이 10분째 없는 코인이 있습니다: ${coins}`, `이 코인의 알림과 손절선이 기다립니다. ${NOTHING}`]],
];

/** What the bot has written itself behind these words is said above already. An error of somebody else's is shown as it came. */
const OWN = /^(?:Send|It|You|No public|Alerts|What comes|Money at|Telegram gives|The network fee|\S+\.json)\b/;

/** Why the bot ends, by what its own words name. */
const ENDS: Array<[RegExp, string]> = [
  [/not encrypted, although/, '데이터 파일이 암호화되어 있지 않습니다. 이 봇은 그렇게 저장하지 않으니 누군가 바꿔 놓은 것일 수 있습니다. 확인하고 다른 곳으로 옮긴 뒤 다시 켜세요.'],
  [/DATA_KEY/, '데이터 파일을 열 수 없습니다. DATA_KEY가 저장할 때 쓴 것과 다르면 이렇게 됩니다. 호스트에서 원래 값으로 되돌리세요. 파일은 건드리지 않았습니다.'],
  [/DATA_FILE|ENOSPC/, '데이터를 저장할 곳에 쓸 수 없습니다. 호스트에서 볼륨이 /data에 연결되어 있는지, 자리가 남아 있는지 확인하세요.'],
  [/PORT/, '다른 프로그램이 같은 PORT를 쓰고 있습니다. 호스트의 설정에서 PORT를 확인하세요.'],
];
export const endInKorean = (why: string): string => ENDS.find(([sign]) => sign.test(why))?.[1] ?? CODE;

/** Nothing when these words are not known here. */
export function inKorean(what: string, why: string): string | undefined {
  const form = FORMS.map(([sign, say]) => ({ named: sign.exec(what)?.[1], say })).find((x) => x.named);
  const known = form?.named ? form.say(form.named, why) : SAID[what];
  if (!known) return undefined;
  const address = /https:\/\/\S+$/.exec(why)?.[0];
  const rest = !why ? '' : OWN.test(why) ? (address ?? '') : `(${why})`;
  return [...known, rest].filter(Boolean).join('\n');
}
