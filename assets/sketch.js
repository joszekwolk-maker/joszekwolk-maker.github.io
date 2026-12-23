// Hand-drawn pictures. Each drawing is plain shapes; the code below redraws them with a
// slightly unsteady line, draws them on when they scroll into view, then keeps them gently alive.
// Classes: "c" = flat color patch, "k" = solid ink. Colors --a, --b, --paper come from the page's CSS.
(() => {
  const stripes = [0, 2, 4, 6].map(i => `<path class="c" fill="var(--a)" d="M${52 + 39.5 * i} 290L${78 + 33 * i} 240L${111 + 33 * i} 240L${91.5 + 39.5 * i} 290Z"/>`).join('');
  const scallops = Array.from({ length: 8 }, (_, i) => `M${52 + 39.5 * i} 290q19.75 24 39.5 0`).join('');
  const ribs = [1, 2, 3, 4, 5, 6, 7].map(i => `M${78 + 33 * i} 240L${52 + 39.5 * i} 290`).join('');
  const art = {
    hero: ['0 0 760 560', `<circle class="c" fill="var(--b)" cx="430" cy="236" r="190"/>
      <path d="M16 510C200 503 500 517 744 508"/>
      <rect x="60" y="230" width="300" height="278" fill="var(--paper)"/><rect x="46" y="200" width="328" height="30" fill="var(--paper)"/>
      <path d="M120 200V146H300V200" fill="var(--paper)"/><path d="M146 176q11-20 22 0t22 0t22 0t22 0t22 0t22 0"/>
      <path d="M52 290L78 240H342L368 290Z" fill="var(--paper)"/>${stripes}<path d="${ribs}"/><path d="${scallops}"/>
      <rect class="c" fill="var(--b)" x="88" y="334" width="142" height="102"/><rect x="84" y="330" width="150" height="110"/><path d="M159 330V440M100 366L128 344M176 372L212 344"/>
      <rect x="78" y="466" width="162" height="26" fill="var(--paper)"/><path d="M100 466q-10-20 2-26q12 8 0 26M136 466q-12-18 0-28q12 10 0 28M176 466q-12-18 0-28q12 10 0 28M214 466q-10-20 2-26q10 8-2 26"/>
      <rect x="264" y="324" width="76" height="184" fill="var(--paper)"/><rect x="278" y="342" width="48" height="66"/><circle class="k" cx="328" cy="428" r="4"/><path d="M288 372q7-14 14 0t14 0"/>
      <path class="c" fill="var(--a)" d="M396 402C382 424 382 448 388 466H440C444 444 442 418 430 402C418 394 406 394 396 402Z"/>
      <path d="M396 402C382 424 382 448 388 466H440C444 444 442 418 430 402"/><path d="M402 466L400 508H386M428 466L431 508H446"/>
      <path d="M432 406C458 402 470 382 468 350"/><circle cx="468" cy="341" r="8" fill="var(--paper)"/><path d="M484 326l9-9M488 342h13M452 326l-7-9"/><path d="M394 408C376 424 372 440 384 452"/>
      <circle cx="413" cy="370" r="25" fill="var(--paper)"/><path class="k" d="M388 368C384 336 442 332 439 368C430 352 402 350 388 368Z"/><path d="M405 380q8 8 17 0"/><circle class="k" cx="406" cy="369" r="2.4"/><circle class="k" cx="422" cy="369" r="2.4"/>
      <path d="M302 162C350 70 430 40 470 92C500 134 432 160 426 108C420 60 480 40 534 78"/><path d="M516 60L537 80L510 90"/>
      <g transform="rotate(6 624 290)"><rect x="540" y="96" width="172" height="356" rx="28" fill="var(--paper)"/><path d="M606 114H646"/>
      <rect class="k" x="556" y="134" width="140" height="70" rx="8"/><path stroke="var(--paper)" d="M572 160H656M572 178H626"/>
      <rect class="c" fill="var(--b)" x="558" y="218" width="140" height="88"/><rect x="556" y="216" width="140" height="88" rx="6"/><path d="M558 290L592 250L618 280L642 258L694 300"/><circle cx="664" cy="242" r="9"/>
      <path d="M560 324H680M560 342H640"/><rect class="c" fill="var(--a)" x="560" y="366" width="136" height="44" rx="22"/><rect x="556" y="362" width="140" height="44" rx="22"/><path d="M596 384H654M646 376L656 384L646 393"/></g>
      <path class="c" fill="var(--a)" d="M716 62C706 38 672 50 690 78L716 104L742 78C760 50 726 38 716 62Z"/><path d="M716 62C706 38 672 50 690 78L716 104L742 78C760 50 726 38 716 62Z"/>`],
    underline: ['0 0 400 30', `<path stroke="var(--a)" d="M6 18C90 6 210 6 392 14C300 14 220 18 150 25"/>`],
    talk: ['0 0 160 120', `<path class="c" fill="var(--b)" d="M66 44H150V96H124L112 112L108 96H66Z"/><path d="M14 14H104V66H50L32 84V66H14Z" fill="var(--paper)"/><path d="M30 34H86M30 48H66"/><path d="M116 40H148V92H126L114 108L110 92H70V78"/>`],
    quote: ['0 0 160 120', `<rect class="c" fill="var(--b)" x="38" y="16" width="72" height="96"/><path d="M34 8H92L108 24V106H34Z" fill="var(--paper)"/><path d="M92 8V24H108M46 40H94M46 54H86M46 68H94"/><path d="M46 90q8-14 14 0t14 0t12-4"/><path d="M96 94L136 46L148 56L108 103L93 108Z" fill="var(--a)"/><path d="M128 56L140 66"/>`],
    build: ['0 0 160 120', `<rect class="c" fill="var(--b)" x="20" y="20" width="126" height="90"/><rect x="14" y="12" width="126" height="90" rx="6" fill="var(--paper)"/><path d="M14 32H140"/><circle class="k" cx="26" cy="22" r="2.6"/><circle class="k" cx="38" cy="22" r="2.6"/><rect x="26" y="44" width="48" height="44"/><path d="M28 82L46 62L58 74L64 68L73 80M86 48H126M86 60H116"/><path d="M96 70L132 86L116 91L110 107Z" fill="var(--a)"/>`],
    live: ['0 0 160 120', `<path class="c" fill="var(--b)" d="M24 92C40 62 70 82 82 70C100 60 130 72 140 96C110 112 50 112 24 92Z"/><path d="M80 8C102 28 102 58 94 78H66C58 58 58 28 80 8Z" fill="var(--paper)"/><circle cx="80" cy="42" r="10" fill="var(--a)"/><path d="M63 54L46 76L66 74M97 54L114 76L94 74"/><path d="M72 84Q70 98 80 110Q90 98 88 84"/><path d="M28 28h12M34 22v12M126 34h12M132 28v12"/>`],
    one: ['0 0 160 120', `<rect class="c" fill="var(--b)" x="50" y="14" width="74" height="98"/><rect x="42" y="8" width="74" height="98" rx="4" fill="var(--paper)"/><rect class="k" x="52" y="18" width="54" height="22"/><path d="M54 54H104M54 66H94"/><rect x="54" y="80" width="36" height="14" rx="7" fill="var(--a)"/>`],
    full: ['0 0 160 120', `<rect class="c" fill="var(--b)" x="78" y="20" width="70" height="90"/><rect x="72" y="6" width="68" height="88" rx="4" fill="var(--paper)"/><rect x="46" y="14" width="68" height="88" rx="4" fill="var(--paper)"/><rect x="20" y="22" width="68" height="88" rx="4" fill="var(--paper)"/><rect class="k" x="30" y="32" width="48" height="20"/><rect x="30" y="60" width="20" height="18"/><rect x="58" y="60" width="20" height="18"/><rect x="30" y="88" width="34" height="13" rx="6" fill="var(--a)"/>`],
    plane: ['0 0 420 150', `<path stroke-dasharray="none" d="M8 122C70 150 120 120 150 92C186 56 150 28 134 56C118 90 200 110 286 66"/><path d="M300 62L408 14L366 104L340 78Z" fill="var(--a)"/><path d="M340 78L408 14M340 78L336 108L352 90"/>`],

    // The five layers of "What goes into your site"
    page: ['0 0 360 460', `<rect class="c" fill="var(--b)" x="14" y="16" width="348" height="448"/><rect x="4" y="4" width="350" height="450" rx="8" fill="var(--paper)"/><g stroke="#cfcfcc" stroke-width="2"><rect stroke="#cfcfcc" stroke-width="2" x="26" y="26" width="308" height="118"/><rect stroke="#cfcfcc" stroke-width="2" x="26" y="176" width="178" height="138"/><rect stroke="#cfcfcc" stroke-width="2" x="236" y="176" width="98" height="138"/><rect stroke="#cfcfcc" stroke-width="2" x="26" y="346" width="308" height="88"/></g>`],
    head: ['0 0 320 130', `<rect class="k" x="3" y="3" width="314" height="124" rx="8"/><path stroke="var(--a)" stroke-width="4" d="M24 108C70 101 130 104 188 105"/>`],
    photo: ['0 0 190 150', `<rect x="3" y="3" width="184" height="144" rx="6" fill="var(--b)"/><circle class="c" fill="var(--a)" cx="150" cy="38" r="17"/><path d="M8 122C50 112 130 116 183 120"/><path d="M46 70V118H128V68" fill="var(--paper)"/><path d="M34 76L87 32L140 76Z" fill="var(--paper)"/><rect x="78" y="86" width="20" height="32" fill="var(--a)"/><path d="M53 83L70 84L69 100L54 99ZM61 84V99"/><path d="M105 84L122 83L121 99L106 100ZM113 84V99"/><path d="M158 118V88M158 90C140 88 142 62 158 60C174 62 176 88 158 90"/>`],
    list: ['0 0 110 150', `<rect x="3" y="3" width="104" height="144" rx="6" fill="var(--paper)"/><path d="M12 42H98M12 74H98M12 106H98"/>`],
    ask: ['0 0 320 100', `<rect x="3" y="3" width="314" height="94" rx="8" fill="var(--paper)"/><rect x="16" y="14" width="138" height="28" rx="5"/><rect x="166" y="14" width="138" height="28" rx="5"/><rect x="16" y="54" width="288" height="32" rx="16" fill="var(--a)"/><path d="M26 29H58M176 29H204"/>`],
    me: ['0 0 400 420', `<rect class="c" fill="var(--b)" x="26" y="28" width="360" height="380"/><rect x="12" y="12" width="360" height="380" rx="10" fill="var(--paper)"/><path d="M40 330H344"/><circle cx="192" cy="138" r="46"/><circle class="k" cx="176" cy="132" r="4"/><circle class="k" cx="208" cy="132" r="4"/><path d="M174 152Q192 170 210 152"/><path d="M106 330C106 240 132 204 192 204C252 204 278 240 278 330"/><rect x="118" y="252" width="148" height="78" rx="8" fill="var(--paper)"/><path d="M178 284L166 293L178 302M206 284L218 293L206 302"/>`],

    tools: ['0 0 400 300', `<circle class="c" fill="var(--b)" cx="214" cy="150" r="118"/><path d="M28 262H374"/><path d="M118 122L96 40Q80 36 78 20L92 28L104 18L102 2Q122 10 118 32L146 122" fill="var(--paper)"/><path d="M264 122V60H288V122" fill="var(--paper)"/><path d="M236 30H300Q322 32 326 52H300V60H252V52H236Z" fill="var(--paper)"/><path d="M160 122V96Q160 86 172 86H228Q240 86 240 96V122"/><rect class="c" fill="var(--a)" x="72" y="130" width="264" height="136"/><rect x="64" y="122" width="264" height="140" rx="8"/><path d="M64 172H328"/><rect x="180" y="158" width="34" height="30" rx="4" fill="var(--paper)"/>`],
    cup: ['0 0 400 300', `<circle class="c" fill="var(--b)" cx="206" cy="150" r="118"/><path d="M40 262H362"/><path d="M152 78C140 62 166 52 154 34M192 78C180 62 206 52 194 34M232 78C220 62 246 52 234 34"/><path d="M272 124C330 108 338 190 262 194"/><path d="M110 104H276Q276 216 228 232H158Q110 216 110 104Z" fill="var(--a)"/><path d="M112 126C150 138 236 138 274 126"/><path d="M84 240H304Q296 260 270 262H118Q92 260 84 240Z" fill="var(--paper)"/>`],
    cut: ['0 0 400 300', `<circle class="c" fill="var(--b)" cx="190" cy="150" r="118"/><path d="M102 34L206 200L190 206L92 52Q92 40 102 34Z" fill="var(--paper)"/><path d="M262 34L158 200L174 206L272 52Q272 40 262 34Z" fill="var(--paper)"/><circle cx="142" cy="232" r="32" fill="var(--a)"/><circle cx="142" cy="232" r="15" fill="var(--paper)"/><circle cx="224" cy="232" r="32" fill="var(--a)"/><circle cx="224" cy="232" r="15" fill="var(--paper)"/><circle class="k" cx="182" cy="164" r="5"/><path d="M310 40H346V262H310Z" fill="var(--paper)"/><path d="M310 66H330M310 88H330M310 110H330M310 132H330M310 154H330M310 176H330M310 198H330M310 220H330M310 242H330"/>`],
    bag: ['0 0 400 300', `<circle class="c" fill="var(--b)" cx="206" cy="150" r="118"/><path d="M36 266H366"/><path class="c" fill="var(--a)" d="M130 98H288L304 270H122Z"/><path d="M122 92H280L296 264H112Z"/><path d="M160 118V72Q162 34 200 34Q240 34 242 72V118"/><path d="M204 214C170 190 172 160 190 160Q202 160 204 174Q208 160 220 160C238 162 238 190 204 214Z" fill="var(--paper)"/><path d="M306 176L340 168L368 196L342 226L312 214Z" fill="var(--paper)"/><circle cx="324" cy="190" r="5"/><path d="M322 186C306 170 300 150 284 142"/>`],
    lost: ['0 0 400 300', `<path class="c" fill="var(--b)" d="M40 266C60 180 130 200 170 170C230 120 330 170 364 266Z"/><path d="M24 266H378"/><path d="M190 266V40H210V266" fill="var(--paper)"/><path d="M96 56H282L316 86L282 118H96Z" fill="var(--a)"/><path d="M304 138H132L100 166L132 194H304Z" fill="var(--paper)"/><path d="M176 76Q178 66 190 68Q202 70 198 80Q190 86 190 94M190 104V106"/><path d="M160 166H262M160 178H226"/><path d="M60 266V240M52 266Q48 250 40 248M340 266V244M348 266Q352 252 360 250"/>`],
    house: ['0 0 760 600', `<circle class="c" fill="var(--a)" cx="610" cy="128" r="62"/><circle class="c" fill="var(--b)" cx="126" cy="326" r="58"/>
      <path d="M20 546C220 538 520 552 742 542"/>
      <path d="M92 542C94 480 92 430 96 372M96 430L66 396M95 460L126 424"/><path d="M96 384C40 390 34 320 74 308C70 250 130 236 146 276C190 280 184 350 142 366C132 384 110 386 96 384"/>
      <path d="M544 250V166H590V290" fill="var(--paper)"/><path d="M536 166H598"/><path d="M566 148q-10-14 2-24t0-26"/>
      <path d="M200 334L420 160L660 334" fill="var(--paper)"/><path d="M176 346L420 150L684 346"/><rect x="214" y="334" width="430" height="208" fill="var(--paper)"/>
      <circle cx="420" cy="252" r="30"/><path d="M420 222V282M390 252H450"/>
      <rect class="c" fill="var(--b)" x="250" y="380" width="106" height="88"/><rect x="246" y="376" width="106" height="88"/><path d="M299 376V464M246 420H352"/><rect x="238" y="464" width="122" height="12" fill="var(--paper)"/>
      <rect class="c" fill="var(--b)" x="520" y="380" width="96" height="88"/><rect x="516" y="376" width="96" height="88"/><path d="M564 376V464M516 420H612"/><rect x="508" y="464" width="112" height="12" fill="var(--paper)"/>
      <rect class="c" fill="var(--a)" x="398" y="382" width="78" height="160"/><rect x="394" y="378" width="78" height="164"/><circle class="k" cx="458" cy="466" r="4"/><rect x="410" y="394" width="46" height="46"/>
      <path d="M376 542V552H490V542"/><path d="M378 364L434 334L490 364" fill="var(--paper)"/>
      <rect x="664" y="470" width="76" height="72" fill="var(--paper)"/><circle cx="702" cy="506" r="24"/><path d="M702 506C696 492 702 484 712 486M702 506C716 500 724 506 722 516M702 506C708 520 702 528 692 526M702 506C688 512 680 506 682 496"/>
      <path d="M682 454q8-10 0-20M702 454q8-10 0-20M722 454q8-10 0-20"/>`],
    unit: ['0 0 400 300', `<path class="c" fill="var(--b)" d="M250 254C230 180 290 150 312 186C340 150 392 180 376 254Z"/><path d="M14 256C120 250 280 262 388 254"/><path d="M280 250C264 196 300 170 318 196C342 166 380 192 366 252"/>
      <rect class="c" fill="var(--a)" x="96" y="82" width="170" height="168"/><rect x="88" y="76" width="170" height="168" fill="var(--paper)"/><path d="M80 76H266V62H80Z" fill="var(--paper)"/><circle cx="160" cy="160" r="60" fill="var(--b)"/><circle cx="160" cy="160" r="40"/><circle class="k" cx="160" cy="160" r="7"/>
      <path d="M160 160C140 130 150 108 172 112C178 132 172 146 160 160C190 142 214 152 208 174C188 180 174 174 160 160C180 190 168 212 146 208C142 188 148 174 160 160C128 176 106 166 112 144C132 140 146 146 160 160"/><path d="M234 100H248M234 114H248M234 128H248M234 142H248M234 156H248"/><path d="M88 214H50V120"/>`],
    heater: ['0 0 400 300', `<circle class="c" fill="var(--b)" cx="210" cy="150" r="112"/><path d="M60 268C150 262 280 272 344 266"/><path d="M174 64V34H60M222 64V22H344"/><path d="M174 78V50H60M236 78V36H344" />
      <rect x="138" y="72" width="124" height="190" rx="16" fill="var(--paper)"/><path d="M138 110H262M138 222H262"/><path class="c" fill="var(--a)" d="M200 136C222 160 228 176 218 192C210 206 188 206 180 192C172 176 186 164 200 136Z"/><path d="M200 132C222 158 228 174 218 190C210 204 188 204 180 190C172 174 186 162 200 132Z"/><circle cx="289" cy="29" r="13" fill="var(--paper)"/><path d="M280 20L298 38"/><path d="M152 262V270M248 262V270"/>`],
    fan: ['0 0 400 300', `<path class="c" fill="var(--b)" d="M200 130L320 290H80Z"/><path d="M200 18V74M178 18H222"/><path d="M190 88C120 70 60 76 34 92C40 112 130 112 190 100M210 88C280 70 340 76 366 92C360 112 270 112 210 100" fill="var(--paper)"/><path d="M184 102C150 122 130 134 126 148C146 158 180 132 194 110M216 102C250 122 270 134 274 148C254 158 220 132 206 110" fill="var(--paper)"/>
      <rect x="172" y="74" width="56" height="34" rx="8" fill="var(--paper)"/><path d="M170 112H230Q228 144 200 146Q172 144 170 112Z" fill="var(--a)"/><path d="M90 252V214H310V252M74 288V244Q74 232 90 236V256H310V236Q326 232 326 244V288Z" fill="var(--paper)"/><path d="M200 214V256"/>`],
    sink: ['0 0 400 300', `<rect class="c" fill="var(--b)" x="96" y="26" width="208" height="120"/><rect x="88" y="20" width="208" height="120"/><path d="M192 20V140M96 122Q130 84 160 110T190 104M196 112Q236 78 290 118"/>
      <path d="M20 200H380V218H20Z" fill="var(--paper)"/><path d="M110 218L122 274H274L286 218" fill="var(--paper)"/><path d="M34 218V290M366 218V290"/>
      <path d="M160 200V116Q160 78 200 78Q240 78 240 112V126H222V114Q222 96 200 96Q178 96 178 116V200Z" fill="var(--paper)"/><path d="M178 158H206V148"/><path d="M148 200H190"/><path class="c" fill="var(--a)" d="M231 142C243 158 245 168 238 176C232 182 226 180 223 174C219 164 226 156 231 142Z"/><path d="M231 138C243 156 245 166 238 174C232 180 226 178 223 172C219 162 226 154 231 138Z"/>`],
    thermostat: ['0 0 400 300', `<circle class="c" fill="var(--b)" cx="210" cy="158" r="114"/><circle cx="200" cy="148" r="112" fill="var(--paper)"/><circle cx="200" cy="148" r="90"/><path stroke="var(--a)" stroke-width="9" d="M137 211A90 90 0 0 1 200 58"/><circle class="k" cx="200" cy="58" r="8"/><path d="M160 120H190L170 176M210 134C210 114 240 114 238 136C236 152 212 160 208 176H242"/><path d="M186 204H214"/><path d="M340 60v24M328 72h24M46 210v20M36 220h20"/>`],
    porch: ['0 0 400 300', `<circle class="c" fill="var(--b)" cx="108" cy="150" r="58"/><circle class="c" fill="var(--b)" cx="292" cy="150" r="58"/><path d="M24 266H376M60 266V282H340V266"/><path d="M36 66L200 14L364 66Z" fill="var(--paper)"/><path d="M52 66V266M70 66V266M330 66V266M348 66V266"/>
      <rect class="c" fill="var(--a)" x="162" y="106" width="84" height="160"/><rect x="156" y="100" width="88" height="166"/><rect x="172" y="116" width="56" height="50"/><path d="M200 116V166"/><circle class="k" cx="230" cy="194" r="4"/>
      <path d="M96 132H120L126 164H90Z" fill="var(--paper)"/><path d="M280 132H304L310 164H274Z" fill="var(--paper)"/><path d="M108 132V118M292 132V118M88 120H128M272 120H312"/>`],
    panel: ['0 0 400 300', `<circle class="c" fill="var(--b)" cx="214" cy="156" r="110"/><rect x="120" y="34" width="160" height="230" rx="8" fill="var(--paper)"/><rect x="142" y="62" width="116" height="176"/><path d="M200 62V238M142 98H258M142 134H258M142 170H258M142 206H258"/><path class="c" fill="var(--a)" d="M330 60L296 124H322L308 172L356 104H328L344 60Z"/><path d="M330 56L296 120H322L308 168L356 100H328L344 56Z"/><path d="M200 34V8"/>`],
    van: ['0 0 760 300', `<path class="c" fill="var(--b)" d="M20 246C60 150 180 190 220 130C300 60 420 140 500 100C620 60 720 150 742 246Z"/><path d="M14 256C240 248 520 264 748 254"/>
      <path d="M190 236V96Q190 82 206 82H436V236Z" fill="var(--paper)"/><path d="M436 114H506Q520 114 528 126L562 178L590 186Q600 190 600 204V236H436Z" fill="var(--a)"/><path d="M456 132H502L530 176H456Z" fill="var(--paper)"/><path d="M190 200H436M456 196H474M584 206H600"/>
      <circle cx="262" cy="238" r="30" fill="var(--paper)"/><circle cx="262" cy="238" r="12"/><circle cx="528" cy="238" r="30" fill="var(--paper)"/><circle cx="528" cy="238" r="12"/>
      <path d="M312 104C338 126 342 154 332 172C324 186 300 186 292 172C282 154 288 126 312 104Z" fill="var(--b)"/><path d="M312 114V176M302 130Q292 150 302 170M322 130Q332 150 322 170"/><path d="M216 72H420M236 72V82M400 72V82"/><path d="M150 130H96M160 160H72M150 190H110"/>`]
  };

  const NS = 'http://www.w3.org/2000/svg', still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  // Resample a shape along its length and push each point off course by a slow wave
  const wobble = (el, r) => {
    const len = el.getTotalLength(), n = Math.max(4, Math.ceil(len / 9)), amp = Math.min(1.7, .5 + len / 160);
    const f = [r() * .03 + .02, r() * .05 + .06], q = [r() * 7, r() * 7, r() * 7, r() * 7], pts = [];
    for (let i = 0; i <= n; i++) {
      const s = len * i / n, p = el.getPointAtLength(s);
      pts.push([p.x + amp * (Math.sin(s * f[0] + q[0]) * .7 + Math.sin(s * f[1] + q[1]) * .4), p.y + amp * (Math.sin(s * f[0] + q[2]) * .7 + Math.sin(s * f[1] + q[3]) * .4)].map(v => +v.toFixed(1)));
    }
    let d = 'M' + pts[0];
    for (let i = 1; i < n; i++) d += `Q${pts[i]} ${(pts[i][0] + pts[i + 1][0]) / 2} ${(pts[i][1] + pts[i + 1][1]) / 2}`;
    return d + 'L' + pts[n];
  };
  const build = svg => {
    const [box, body] = art[svg.dataset.art];
    svg.setAttribute('viewBox', box); svg.innerHTML = body;
    // One path per pen stroke
    svg.querySelectorAll('path').forEach(p => {
      const subs = p.getAttribute('d').match(/M[^M]+/g);
      if (subs.length > 1) { subs.forEach(d => { const c = p.cloneNode(); c.setAttribute('d', d); p.before(c); }); p.remove(); }
    });
    const src = [...svg.querySelectorAll('path,rect,circle')], r = rand(src.length * 97 + 13);
    const frames = Array.from({ length: still ? 1 : 3 }, () => src.map(el => wobble(el, r)));
    const base = document.createElementNS(NS, 'g'); base.append(...svg.childNodes);
    const groups = frames.map((ds, k) => {
      const g = base.cloneNode(true); g.setAttribute('class', 'k' + k);
      [...g.querySelectorAll('path,rect,circle')].forEach((el, i) => {
        const p = document.createElementNS(NS, 'path');
        for (const a of ['class', 'fill', 'stroke', 'stroke-width']) if (el.hasAttribute(a)) p.setAttribute(a, el.getAttribute(a));
        p.setAttribute('d', ds[i]); p.setAttribute('pathLength', 1); p.style.setProperty('--i', (i / src.length).toFixed(3));
        el.replaceWith(p);
      });
      return g;
    });
    svg.replaceChildren(...groups);
  };
  const live = new IntersectionObserver(l => l.forEach(e => { e.target.classList.toggle('alive', e.isIntersecting); if (e.isIntersecting && e.intersectionRatio > .2) e.target.classList.add('drawn'); }), { threshold: [0, .25] });
  document.querySelectorAll('svg[data-art]').forEach(svg => { if (!art[svg.dataset.art]) return; build(svg); if (still) svg.classList.add('drawn'); else { svg.classList.add('sketching'); live.observe(svg); } });

  // Content eases into place once
  if (!still) {
    document.documentElement.classList.add('anim');
    const seen = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
    document.querySelectorAll('.r').forEach(el => seen.observe(el));
  }
})();
