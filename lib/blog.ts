export type PostLink = { href: string; label: string };

export type Post = {
  slug: string;
  title: string;
  eyebrow: string;
  /** the search term this post is written for */
  keyword: string;
  summary: string;
  art: string;
  published: string;
  next: PostLink;
  related: PostLink[];
  sections: { heading: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "furry-ref-sheet-cost",
    title: "How much does a furry ref sheet cost in 2026?",
    eyebrow: "Commission pricing",
    keyword: "how much does a furry commission cost",
    summary:
      "Refpaw lists furry ref sheets at $95, $145 and $195. See what each tier includes and what moves a quote before you pay anything.",
    art: "refsheet-coyote",
    published: "2026-11-17",
    next: { href: "/furry-ref-sheet-commission", label: "See ref sheet prices" },
    related: [
      { href: "/blog/what-to-put-on-fursona-ref-sheet", label: "What to put on the sheet" },
      { href: "/blog/fursuit-ref-sheet", label: "What a fursuit maker needs" },
      { href: "/furry-commission-prices", label: "Every listed price" },
    ],
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "A furry ref sheet at Refpaw is listed at $95 for a simple flat-color sheet, $145 for the standard shaded sheet, and $195 for a fursuit-ready sheet. Those are the prices written on the ref sheet page. You still get a written quote and a delivery date before you pay anything, so the number you approve is the number for your character, not a surprise after the sketch.",
          "There is no single price that fits every character, and a quote that hides the views, the palette or the revision stage is not cheaper just because the total looks low. Compare sheets by what is actually drawn.",
        ],
      },
      {
        heading: "What each listed tier includes",
        paragraphs: [
          "The $95 simple sheet is flat color, a front view, a back view, and a color palette with hex codes. It is the right starting point when the design already exists and the markings are not hard to follow. It is a working reference, not a poster.",
          "The $145 standard sheet adds shading, two expressions and detail callouts on top of the simple sheet. Shading helps the character read as a finished drawing. The callouts are where paw pads, mouth color, scars and asymmetrical markings get named so the next artist does not have to guess.",
          "The $195 fursuit-ready sheet adds a side view, separate paw and tail details, and fabric color notes for a maker. A maker needs the local color of the fur, not a lighting effect, and they need to see the character from the side so the muzzle, chest and tail read in three dimensions. If you already know a suit is the goal, start here instead of paying to upgrade a simple sheet later.",
        ],
      },
      {
        heading: "What moves a quote up or down",
        paragraphs: [
          "Extra views, wings, armor, dense markings and a large number of accessories add drawing time. Designing the character from scratch is listed as a $35 add-on, because the artist is inventing the design with you rather than recording one you already have. Commercial rights, if you want to sell the art on merch, are quoted separately. Personal use, including a profile picture, a stream and sharing the sheet, is included.",
          "A clear brief can keep you in a lower tier. If you send a description of where every marking sits, the artist spends the sketch rounds on likeness instead of on discovering the design. Two rounds of sketch changes are included. Larger changes after you approve the sketch and color has started are quoted on their own.",
        ],
      },
      {
        heading: "How to compare a Refpaw quote with another",
        paragraphs: [
          "Line the quotes up on the same questions. Who is the artist, and can you see that their portfolio is the same hand? Does the price include a front and back view, a palette with hex codes, and a sketch you approve before color? What file do you receive, and may you give that file to another artist or a fursuit maker? A ref sheet that you cannot hand to the next person is not doing its job.",
          "Also compare the payment shape. Refpaw lists a deposit to start and the balance when you approve the sketch. If the sketch is still not right after the included rounds, the deposit is refunded. A lower headline price that takes the full amount up front, skips the sketch, or will not name the artist is not the same product.",
        ],
      },
      {
        heading: "What to do before you pay",
        paragraphs: [
          "Read the tier list, pick the sheet you actually need, and send the character description with any older drawing you already trust. Ask for the deliverables in the quote: views, expressions, callouts, file type and the date. The public queue shows where an open order stands once it is underway.",
          "If you only need a headshot or a set of chat stickers, do not buy a ref sheet to get them. Icons start at a listed $40 and a pack of six stickers starts at a listed $60. The first fursona bundle, listed at $185, puts a ref sheet, an icon and six stickers in one style when you want all three to match.",
        ],
      },
      {
        heading: "What the price does not include",
        paragraphs: [
          "The listed sheet price is the drawing. It is not a fursuit, a commercial merch license, or a promise that every future artist will work for free from the file. Personal use is included: you can use the sheet as a profile reference, share it, and hand it to another artist or a maker. Selling the artwork itself on a product is a separate quote. Character design from scratch, when you do not have a design yet, is listed at $35 on top of the sheet because the artist is inventing options with you.",
          "Timing is also outside the dollar figure. Most ref sheets are listed at one to two weeks from the approved sketch, and the artist confirms the date in the quote. A rush, a large number of wings and accessories, or a brief that changes after the sketch is approved will move either the date or the price. Ask which one before you say yes. The public queue is there so an open order is not a private mystery.",
        ],
      },
    ],
  },
  {
    slug: "what-to-put-on-fursona-ref-sheet",
    title: "What to put on a fursona ref sheet",
    eyebrow: "Reference sheet checklist",
    keyword: "fursona reference sheet",
    summary:
      "A useful fursona ref sheet has front and back views, a hex palette, and callouts for the markings other artists would otherwise guess.",
    art: "refsheet-saarema",
    published: "2026-11-17",
    next: { href: "/furry-ref-sheet-commission", label: "Order a ref sheet" },
    related: [
      { href: "/blog/furry-ref-sheet-cost", label: "What a ref sheet costs" },
      { href: "/blog/describe-your-fursona", label: "How to brief your artist" },
      { href: "/blog/fursuit-ref-sheet", label: "Fursuit-ready details" },
    ],
    sections: [
      {
        heading: "Start with the views someone else can redraw",
        paragraphs: [
          "A fursona ref sheet is a record of the character, not a single pretty pose. The minimum that holds up is a front full-body view and a back full-body view. Together they show the silhouette, the markings that wrap around the body, and the proportions another artist will copy. Add a side view when the muzzle, chest, wings or tail only make sense in profile.",
          "Keep the pose simple. A standing character with the limbs readable is more useful than a dynamic scene, because the next person is measuring the design, not the mood. Clothing can sit on a separate figure so the markings underneath are still visible. If a piece of clothing is part of the character, say so. If it is optional, say that too.",
        ],
      },
      {
        heading: "Put a real palette next to the character",
        paragraphs: [
          "Color chips with hex codes are what stop the next commission from drifting. Place them on a flat area of the sheet, away from shadows and highlights. The chip should be the local color of the fur or the clothing, the color you would buy as fabric, not the color of a rim light.",
          "Name the colors in words as well as numbers if a name helps you. “The inner ear is the same pink as the paw pads” is a useful sentence. “Sort of warm” is not. If two areas look similar but must not match, say that explicitly. Artists will match them unless you tell them not to.",
        ],
      },
      {
        heading: "Call out the details people miss",
        paragraphs: [
          "Paw pads, mouth and tongue color, claws, scars, piercings and asymmetrical markings are the usual places a sheet fails. Draw them large enough to see, and add a short label. A scar that only exists on the left thigh will be mirrored by the next artist if the sheet never says “left only.”",
          "Accessories need the same treatment. A collar, glasses, jewelry or a prosthetic should show how it sits, and whether it comes off. Floating or detachable parts, which matter a lot on mechanical characters, should be labeled as detachable so they are not fused into the body by accident.",
        ],
      },
      {
        heading: "Expressions, notes, and what to leave off",
        paragraphs: [
          "Two or three head expressions are enough for a standard sheet. Pick the ones you actually use: a neutral face, a smile, and one that carries the character’s personality. A long row of expressions is worth the space when the face is the design, as it is with a visor, and less useful when every face is the same muzzle with a different mouth.",
          "Leave the sheet free of watermarks that cover markings, and free of a background scene. A credit line with the artist’s name belongs on the sheet. Refpaw’s rule is that the named artist signs the work. A paragraph of lore can live in a corner if it changes how the character looks. A paragraph that does not change the drawing can live in your own notes instead.",
        ],
      },
      {
        heading: "A checklist before you call it finished",
        paragraphs: [
          "Front and back are both there. The palette has hex codes. Markings that are not symmetrical are labeled. Paw pads, mouth color and any scars are visible. Expressions are the ones you will reuse. The artist’s name is on the piece. You can hand the file to a stranger and they could redraw the character without messaging you.",
          "If a fursuit is the plan, add the side view and the maker notes before you approve color. Retrofitting those onto a finished simple sheet means paying for the drawing twice. The fursuit-ready tier exists so those views are part of the original scope.",
        ],
      },
      {
        heading: "Hand the file to the next person",
        paragraphs: [
          "The test of a finished sheet is whether someone who has never met you can redraw the character from the file alone. Send it to a friend and ask them to point at the eye color, the edge of the chest marking, and one detail that is not symmetrical. If they have to message you for any of those, the callout is missing and the sheet is not done. That test is more honest than asking whether the drawing looks impressive.",
          "Keep your own copy of the full-size file. A page on a website is not a backup, and a crop that cuts off the palette is not the sheet. When you commission again, send that same file as the reference and say which parts, if any, have changed. Artists will follow the newest sheet you give them, so an old sketch and a new sheet in the same message need one sentence that says which one wins.",
        ],
      },
    ],
  },
  {
    slug: "commission-furry-art-safely",
    title: "How to commission furry art safely",
    eyebrow: "Safe commissioning",
    keyword: "how to commission a furry artist",
    summary:
      "Check the named artist, get the scope in writing, and know the sketch-stage refund before you pay a deposit on furry art.",
    art: "scene-portal-wolf",
    published: "2026-11-17",
    next: { href: "/our-promise", label: "Read our promise" },
    related: [
      { href: "/blog/furry-commission-terms", label: "Commission terms, explained" },
      { href: "/blog/furry-ref-sheet-cost", label: "What a ref sheet costs" },
      { href: "/faq", label: "Questions before you order" },
    ],
    sections: [
      {
        heading: "Know who is drawing it",
        paragraphs: [
          "The safest commission is one where you can name the artist and see a body of work in that same hand. Follow the profile from a place the artist already uses, compare the line and color across several pieces, and be wary of a portfolio that changes style in every image. Refpaw lists an artist only after the profile, the portfolio and the permission to show the work are confirmed. Right now that list is one artist, LunaFlare, and the site says so rather than implying a larger roster.",
          "Reverse-image search a piece if something feels off. Stolen portfolio images are a common scam, and they often sit next to prices that look too low for the rendering. A named credit on the finished file is part of the protection: you should be able to point at the person who drew it.",
        ],
      },
      {
        heading: "Get the scope in writing before you pay",
        paragraphs: [
          "Ask for the deliverables, the price, the revision stage, the date, the usage rights and the refund rule in the same quote. “A ref sheet” is not a scope. “Front and back, flat color, palette with hex codes, two rounds of sketch changes, personal use” is a scope. The listed Refpaw prices are a starting point. The quote you approve is the one that counts.",
          "Pay in a way you understand. Refpaw’s listed terms take a deposit to start and the balance when you approve the sketch, by card, without requiring a PayPal account. Full payment up front, payment to a newly created account, or pressure to pay in the next hour are reasons to stop and reread the terms.",
        ],
      },
      {
        heading: "Use the sketch as the decision point",
        paragraphs: [
          "A sketch is where likeness, markings and pose get settled, while changes are still cheap. Two rounds are included at that stage. If the sketch is still not your character after those rounds, the deposit is refunded. That is a safer structure than discovering the problem after the piece is fully rendered.",
          "Color starts after you approve the sketch. Small fixes after that, such as a wrong eye color, are treated as corrections. A new marking, a new species detail or a redesigned outfit is a new quote, because it is new drawing. Say the must-keep details in the brief so they are in the sketch the first time.",
        ],
      },
      {
        heading: "Warning signs worth walking away from",
        paragraphs: [
          "Copied portfolios, accounts that change names, a refusal to show work in progress, and a refusal to name who is drawing are the usual red flags. So is an offer of AI-generated art sold as a hand-drawn commission. Refpaw’s promise is that sketch, line and color are done by a person, and that you can ask for work-in-progress shots.",
          "NSFW requests are outside what Refpaw draws. A seller who agrees to anything, with no written terms, is not more flexible. They are harder to hold to a refund. Read the terms on payment, cancellation, credit and personal versus commercial use before you send the deposit.",
        ],
      },
      {
        heading: "After the file arrives",
        paragraphs: [
          "Check the file against the quote: the views you paid for, the palette, and the credit line. Keep your own copy. A download link is not a backup. Personal use covers your profile, your stream and sharing the piece. Selling it on merch needs a commercial license, which is quoted separately.",
          "You can give a ref sheet to another artist or a fursuit maker. That is the point of the sheet. You do not need to commission the same character from scratch every time if the sheet is clear. If a later artist’s result does not match, the sheet is the document you both look at.",
        ],
      },
      {
        heading: "A short checklist before the deposit",
        paragraphs: [
          "You can name the artist and you have seen more than one piece in that style. The quote lists the views or the file count, the price, the sketch rounds, the date and whether personal use is included. You know what the deposit is and that the balance waits until you approve the sketch. You know the deposit comes back if the sketch is still wrong after those rounds. None of this requires you to be an expert. It requires the seller to write it down.",
          "If any line is missing, ask for it before you pay. A serious artist can answer in a few sentences. Refpaw’s promise page states the parts that do not bend: the work is SFW, it is drawn by a person, and the artist’s name stays on the piece. The rest of the scope belongs in your quote, because a wolf with wings is not the same job as a bust icon.",
        ],
      },
    ],
  },
  {
    slug: "describe-your-fursona",
    title: "How to describe your fursona to an artist",
    eyebrow: "Character brief",
    keyword: "how to make a fursona",
    summary:
      "A fursona brief an artist can draw from: species, markings, the details that must not change, and which pictures are only inspiration.",
    art: "refsheet-violet-hyena",
    published: "2026-11-17",
    next: { href: "/start", label: "Start a commission" },
    related: [
      { href: "/blog/what-to-put-on-fursona-ref-sheet", label: "What belongs on the sheet" },
      { href: "/blog/furry-ref-sheet-cost", label: "How the price is set" },
      { href: "/species", label: "Species guides" },
    ],
    sections: [
      {
        heading: "Lead with the facts that change the drawing",
        paragraphs: [
          "Start with species, build and the overall impression, then the colors and where the markings sit. “Tall, narrow wolf, gray body, cream chest, the cream stops in a clean line under the ribs, green eyes, one torn left ear” is a brief. “Cool mysterious wolf” is a mood. Moods help the pose. They do not place the markings.",
          "Say which markings are symmetrical. That single answer changes the back view. If you have an older drawing or a photo of the coat pattern, send it. Artists match what they can see faster than what they have to interpret from adjectives.",
        ],
      },
      {
        heading: "Separate must-haves from inspiration",
        paragraphs: [
          "Label the details that cannot change: eye color, a scar, a specific accessory, a species trait you own under someone else’s rules. Then label the rest as flexible. A brief where everything is equally important gives the artist no room to solve the pose, and it uses up both sketch rounds on ranking your own list.",
          "Moodboards and animal photos are inspiration. They are not permission to copy another artist’s character or a copyrighted design. If you are commissioning a closed species, say that you own the character under that species’ rules. Refpaw does not draw copyrighted characters from games or shows for commercial use.",
        ],
      },
      {
        heading: "Personality is for the pose, not the palette",
        paragraphs: [
          "A few traits, such as calm, shy or playful, help the artist choose an expression and a stance. Mention a signature object if it should appear in the piece. Do not expect a personality paragraph to pick the hex codes. If the character is usually seen in one outfit, include it. If the outfit changes, ask for the body markings on their own figure so they are not hidden.",
          "For an icon, say how the character should read at thumbnail size. Ear shape, eye color and the largest marking do more work than fine pattern. For stickers, list the expressions you actually send in chat, in order, before you ask for jokes.",
        ],
      },
      {
        heading: "Species details that save a round of changes",
        paragraphs: [
          "Wolves need the edge of each marking and whether the ears are tall or rounded. Foxes need the type, because a fennec, an arctic fox and a red fox are different silhouettes, and the tail is the largest block of color on the body. Dragons need horn count, wing type and whether the wings fold. Protogens need the visor treated as a face: the light color and the expressions, plus where fur meets armor.",
          "If you do not know yet, say “not decided” instead of inventing a detail you will want changed. An undecided tail tip is one question at sketch stage. A wrong tail tip that was written down as final is a revision.",
        ],
      },
      {
        heading: "What to send with the request",
        paragraphs: [
          "Send the written brief, any reference you have the right to share, and the product you want: ref sheet, icon, stickers, or the bundle. Name the artist if you have chosen one. Say whether you need the design invented. Character design from scratch is listed as a $35 add-on and starts from two or three sketched directions rather than a single guess.",
          "You do not need a finished vocabulary. Plain sentences are better than a pile of slang if the slang can mean two shapes. The artist would rather ask one question now than repaint a marking after you have approved the sketch.",
          "A useful order is: species and build, base colors, where the markings stop, the three details that must not change, then the pose or the product. Put “not sure” on anything you have not decided. A blank is cheaper than a confident wrong answer, because a wrong answer gets drawn into the sketch and then spends one of the two included rounds. If you are deciding between two ear shapes or two tail tips, say both and ask the artist to sketch them side by side on the first pass.",
          "Send the same brief you would be willing to reread in a month. Future you, and the next artist, will use it as the companion to the sheet. If a sentence does not change a line on the drawing, cut it. Lore can matter when it forces a visible choice, such as a missing eye or a branded mark, and it can wait when it does not.",
        ],
      },
    ],
  },
  {
    slug: "telegram-sticker-pack",
    title: "Make a Telegram sticker pack from your furry art",
    eyebrow: "Telegram stickers",
    keyword: "telegram sticker pack size",
    summary:
      "Turn furry stickers into a Telegram pack: 512px transparent files, matching emoji, and a test in both light and dark chats.",
    art: "sticker-coyote-grin",
    published: "2026-11-17",
    next: { href: "/furry-telegram-sticker-commission", label: "Order a sticker pack" },
    related: [
      { href: "/blog/describe-your-fursona", label: "How to describe the character" },
      { href: "/furry-icon-commission", label: "Icon commissions" },
      { href: "/blog/furry-commission-terms", label: "What the terms mean" },
    ],
    sections: [
      {
        heading: "What you are actually making",
        paragraphs: [
          "A Telegram sticker pack is a set of images you send inline in a chat, attached to emoji. The drawings can also be resized for Discord emotes, which is why a pack is more useful than one illustration. Refpaw’s sticker commissions are built for that: transparent files at 512 pixels, with the expressions you choose.",
          "A pack of six is the listed starting size, at $60. Twelve and twenty-four exist when you already know you will use more faces. Six well-chosen expressions beat twenty-four near-duplicates. Order the count you will send, not the count that looks complete in a grid.",
        ],
      },
      {
        heading: "Prepare files that will not clip",
        paragraphs: [
          "Each sticker needs a transparent background and empty space around ears, horns, hair and any text. Artwork that touches the edge of the canvas gets cut off in chat. 512 pixels on the long side is the size Refpaw delivers, which is the size Telegram’s sticker tools expect you to start from.",
          "Keep the character’s colors consistent with the ref sheet or the icon if you have one. A sticker pack that introduces a new eye color will bother you every time it sits next to your profile picture. If you do not have a sheet yet, decide the palette in the brief before the sketch, and use the same artist for the icon so the set matches. That is what the first fursona bundle is for.",
        ],
      },
      {
        heading: "Pick expressions in the order you will send them",
        paragraphs: [
          "Start with the reactions you already use: happy, laugh, sad, angry, love, confused. Add a joke or a reference only after those exist. Write the list in the commission so the artist is not guessing which six faces matter. A visor character should describe the symbols on the visor, because that is the expression.",
          "Test the silhouettes at a small size before you fall in love with a detailed pose. A full-body action scene often becomes a blob at sticker size. A head and shoulders, with the ears inside the canvas, usually survives.",
        ],
      },
      {
        heading: "Create the pack in Telegram",
        paragraphs: [
          "Use Telegram’s own sticker tools rather than a random bot you do not recognize. Upload the transparent files, assign an emoji to each sticker that matches the face, and name the pack something you can find again. Send every sticker into a chat you control before you share the link.",
          "Look at them on both a light theme and a dark theme. A pale muzzle can vanish on white, and a dark outline can vanish on black. If an edge disappears, the file needs a slight adjustment, which is cheaper to catch before you publish the pack than after your friends have added it.",
        ],
      },
      {
        heading: "Rights, credit, and what not to upload",
        paragraphs: [
          "Personal use includes sending the stickers and using them as emotes. Selling the images on merch is a separate commercial license. Keep the artist’s credit somewhere you control, even though a sticker file itself rarely has room for a signature. Do not upload someone else’s character, and do not turn an AI image into a pack and call it a commission.",
          "If you only need one face for a profile, an icon is the smaller order. Icons are listed from $40, flat or shaded, with square and round crops. A sticker pack is for the range of moods. Order the one you will actually use.",
          "Before you publish, open the pack on a phone, not only on the computer where you built it. Check that ears and horns are fully inside the frame, that the emoji you assigned is the one you will search for, and that a pale character still has a readable edge on a white chat. Fix those in the file. Do not rely on Telegram to crop them for you.",
          "If the character already has a ref sheet, match the sticker colors to the hex codes on that sheet rather than to a screenshot of a shaded drawing. Shading shifts the color. The chip is the color you asked for. Six stickers that match the sheet will still look like your character next to an icon from the same artist. Six stickers colored from memory will not.",
        ],
      },
    ],
  },
  {
    slug: "fursuit-ref-sheet",
    title: "What a fursuit maker needs from your ref sheet",
    eyebrow: "Fursuit-ready reference",
    keyword: "fursuit reference sheet",
    summary:
      "A fursuit maker needs flat colors, a side view, paws, tail, and notes that start a conversation instead of pretending to be a pattern.",
    art: "refsheet-grey-wolf",
    published: "2026-11-17",
    next: { href: "/furry-ref-sheet-commission", label: "Order a fursuit-ready sheet" },
    related: [
      { href: "/blog/what-to-put-on-fursona-ref-sheet", label: "What belongs on any sheet" },
      { href: "/blog/furry-ref-sheet-cost", label: "Simple, standard, fursuit-ready" },
      { href: "/furry-ref-sheet-commission", label: "Ref sheet commissions" },
    ],
    sections: [
      {
        heading: "A pretty sheet and a maker’s sheet are different",
        paragraphs: [
          "A fursuit maker is trying to cut fabric, place markings and build a head that you can see out of. A dramatic lighting render makes that harder. They need the local color of each area, a clear edge where one color stops, and enough views to understand the volume of the head, chest, paws and tail.",
          "Refpaw’s fursuit-ready ref sheet is the listed $195 tier. It includes everything in the standard sheet, plus a side view, paw and tail details, and fabric color notes. Those notes are there so you and the maker can talk about materials. They are not a sewing pattern and they are not a promise about how a studio will build the suit.",
        ],
      },
      {
        heading: "Views that save a remake",
        paragraphs: [
          "Front and back show the markings. The side view shows the muzzle length, the chest depth and how the tail leaves the body. Separate drawings of the paws, the tail tip and the ears are worth the space when those shapes are unusual. A paw with a non-standard pad layout should be drawn large and labeled.",
          "Symmetry has to be stated. Makers will repeat a marking on both legs unless the sheet says the left is different. The same is true for a notch in one ear or a scar. Write “left only” on the callout. Do not leave it as a detail someone might read as style.",
        ],
      },
      {
        heading: "Colors a maker can match",
        paragraphs: [
          "Use flat chips and hex codes. If you care about a real fur color, say whether the hex is a target or only a screen approximation, because fabric will not match a monitor exactly. Point at which areas must match each other. Socks, a tail tip and an ear lining that share one color should say so.",
          "Keep gradients and painted lighting off the reference figure. A tint that only exists because of a sunset in the illustration will be built into the suit if you do not say “lighting, not a marking.” The artist’s job on this tier is to separate the design from the mood.",
        ],
      },
      {
        heading: "Notes that help, and notes that overreach",
        paragraphs: [
          "Useful notes cover removable accessories, where you need to see out, and any ventilation preference you already know you have. They also cover pieces that should not be sewn down, such as a collar you want to take off. Mark those as removable.",
          "Avoid instructing the maker’s construction. Foam thickness, eye mesh and cooling are their craft, and a note that pretends to specify them can conflict with how they work. The sheet should describe the character. The maker decides the build. If you have a studio in mind, you can show them the sheet and let them ask for one more angle before they quote.",
        ],
      },
      {
        heading: "When to commission this tier",
        paragraphs: [
          "Commission the fursuit-ready sheet when a suit is the reason you want the art, or when you already know you will hand the file to a maker. If you only need a profile picture and a record of the markings, the simple or standard sheet is the smaller scope. Upgrading later means drawing the side view and the detail calls as new work.",
          "Bring any existing drawing with you, and say which parts of it are wrong. Makers and artists will follow the newest sheet you give them. A clear fursuit-ready file, with the artist’s name on it, is the one to send.",
          "When you do send it, send the full file, not a photo of a screen. A maker needs the palette at the edge of the sheet as much as the character in the middle. Tell them which view is the authority if an older sketch disagrees with the new one. Left and right should be labeled if your character is not symmetrical, because a flipped reference is a common way for a single torn ear to swap sides.",
          "The sheet does not book the suit and it does not set the maker’s price. It gives them a design they can quote from. If they ask for one more angle, that is a small additional drawing, not a sign the sheet failed. A sheet that already has front, back, side, paws and tail simply means that extra angle is rare.",
        ],
      },
    ],
  },
  {
    slug: "protogen-ref-sheets",
    title: "Protogen ref sheets: what your artist needs to know",
    eyebrow: "Protogen design",
    keyword: "protogen ref sheet",
    summary:
      "A protogen ref sheet has to show the visor expressions, where fur meets armor, and that the design follows the current species rules.",
    art: "refsheet-orca-canine",
    published: "2026-11-17",
    next: { href: "/furry-ref-sheet-commission", label: "Order a ref sheet" },
    related: [
      { href: "/blog/what-to-put-on-fursona-ref-sheet", label: "What belongs on a sheet" },
      { href: "/blog/describe-your-fursona", label: "How to write the brief" },
      { href: "/faq", label: "Closed species and copyright" },
    ],
    sections: [
      {
        heading: "Treat the visor as the face",
        paragraphs: [
          "On a protogen, the visor does the job a muzzle expression does on other species. A useful sheet shows several visor states, not one glowing oval. List the expressions you actually use, in order, and define the light color with a hex code. Symbols have to stay readable at icon size, so a complicated design inside the visor needs a simple version as well.",
          "Say what the visor does in a neutral pose. If the “resting” face is already a symbol, the artist should not invent a blank screen. If the screen can be off, show that too, because an off visor is a different face and a different color.",
        ],
      },
      {
        heading: "Map fur, armor, and the seam between them",
        paragraphs: [
          "Front, back and side views should show where the organic body stops and the mechanical parts start. That seam is the detail other artists get wrong. Label floating parts and anything that detaches. A tail attachment, an ear piece or a chest panel that comes off will be drawn as fused if the sheet never says otherwise.",
          "Give the lights their own chips, separate from the fur palette. Emissive color and surface color are different materials. A blue light on a white panel is not the same note as a blue panel. Write both down.",
        ],
      },
      {
        heading: "Check the species rules before lineart",
        paragraphs: [
          "Protogens are an open species, and some rarer traits are restricted by the species creator. Those rules can change, so confirm the current official guidance and any ownership requirement before the design is finalized. Tell your artist which traits you are using and that you are allowed to use them.",
          "Refpaw does not currently have a finished protogen in the public portfolio. The species page says that plainly. Ask the artist for protogen examples from their own work before you order, and do not treat a different species’ sheet as proof they have drawn a visor. The sheet layout, views, callouts and palette, is the same. The subject is not.",
        ],
      },
      {
        heading: "What to put in the brief",
        paragraphs: [
          "Include the animal base under the armor, the visor expressions, the light colors, the fur and armor layout, and any wings or extra parts. Say which parts are symmetrical. A protogen with a different panel layout on each arm needs that called out the same way a wolf with one torn ear does.",
          "If you also want stickers, decide the visor expressions first. The sticker set should repeat the same symbols, or the chat faces will not match the sheet. One artist drawing both is how you keep them consistent.",
        ],
      },
      {
        heading: "Scope and honesty",
        paragraphs: [
          "A protogen sheet is still a ref sheet: front, back, palette, and the callouts the design needs. Wings, a large number of panels or a from-scratch design add drawing time. Design from scratch is listed at $35 on top of the sheet. The quote should name the views and the visor row before you pay the deposit.",
          "Personal use includes sharing the sheet and handing it to another artist. Commercial merch is a separate license. Keep the artist credit on the file. The point of the sheet is that the next person can rebuild your character, visor included, without guessing.",
          "List the visor expressions in the order you use them in chat, and give each one a short name you and the artist share. “Happy” is less useful than “two carets and a small bar.” If a symbol only appears in one sticker and not on the sheet, the next artist will not know it exists. Put the full set on the sheet, then repeat the ones you need as stickers.",
          "Also write down parts that move. Ear fins, a jaw panel, a tail port and lights that change color are four different notes. A single phrase like “the usual protogen parts” leaves every one of them to be invented. If a trait is restricted, say that you have the permission the species creator requires, and be ready for the artist to ask where that permission is recorded. That question is part of drawing the character correctly, not a delay. A sheet that names those parts, shows the visor row, and keeps the artist’s credit is the file you can hand to the next person without starting the description over.",
        ],
      },
    ],
  },
  {
    slug: "furry-commission-terms",
    title: "What is a YCH? Furry commission terms explained",
    eyebrow: "Commission glossary",
    keyword: "furry ych",
    summary:
      "YCH, adoptable, ref sheet, WIP and TOS explained in plain language, so you know the product before you pay for furry art.",
    art: "art-magazine-cover",
    published: "2026-11-17",
    next: { href: "/faq", label: "See all questions" },
    related: [
      { href: "/blog/commission-furry-art-safely", label: "How to commission safely" },
      { href: "/blog/furry-ref-sheet-cost", label: "What a ref sheet costs" },
      { href: "/terms", label: "Refpaw terms of service" },
    ],
    sections: [
      {
        heading: "YCH means the picture is already composed",
        paragraphs: [
          "YCH stands for “your character here.” The artist has already designed the pose, the scene or the outfit, and your character is drawn into that existing composition. You are not commissioning a free choice of pose. You are buying a slot in a picture that already has a shape. Ask what you are allowed to change. Sometimes the expression is flexible and the pose is not.",
          "A YCH is different from a normal commission, where you and the artist agree the pose from your brief. Refpaw’s commission pages are the second kind: you describe the character, choose the product, and approve a sketch of that character. If a listing says YCH, read it as a fixed composition before you compare the price with a custom sheet.",
        ],
      },
      {
        heading: "An adoptable is a character for sale",
        paragraphs: [
          "An adoptable is a finished character design that someone can buy, usually with a written rule about how the design may be used and whether the original artist keeps any rights. You are buying the character, not hiring someone to draw the character you already have. The terms on that sale decide if you can change the design, commission other artists, or resell it.",
          "Do not treat an adoptable price as a commission price. They are different products. A ref sheet of your own character records a design you already own. An adoptable transfers a design someone else invented, under whatever limits they wrote down.",
        ],
      },
      {
        heading: "Ref sheet, icon, and WIP",
        paragraphs: [
          "A ref sheet is the reference document: the views, the palette and the callouts another artist can follow. An icon is a headshot for a profile, listed separately because it is a different amount of drawing. A sticker pack is a set of expressions as transparent files. None of these is a YCH unless the listing says the composition is fixed.",
          "WIP means work in progress. On a normal commission it is the sketch or a partial coloring, shown so you can still correct the design. Approving a WIP is a decision. At Refpaw, color starts after the sketch is approved, and the included changes happen at that earlier stage. A WIP posted publicly is also how you can see that a piece is being drawn by hand.",
        ],
      },
      {
        heading: "TOS, personal use, and commercial use",
        paragraphs: [
          "TOS means terms of service. The parts that change your order are payment, revisions, cancellation, credit, and what you may do with the file. Personal use on Refpaw covers a profile picture, a stream, badges and sharing. Selling the art on merchandise needs a commercial license, quoted by the artist. Your character remains yours. The artist keeps the right to show the piece in a portfolio and to credit you as the owner.",
          "Read those sections before you pay a deposit, not after the file arrives. A cheap price that keeps the copyright in a way you did not expect is not a discount. The terms page is the document. A glossary entry is only the map to it.",
        ],
      },
      {
        heading: "Words that should be in the quote",
        paragraphs: [
          "Whatever the label, the quote should name the artist, the views or the file count, the price, the revision stage, the date and the usage. “YCH slot, no changes, full payment now” and “custom ref sheet, two sketch rounds, deposit now and the rest at sketch approval” should not be compared as if they were the same sentence.",
          "If a word in a listing is new, ask what it changes about the file you receive. The point of the jargon is to be precise. If the seller cannot explain it in a sentence, you do not yet know what you are buying.",
          "A few more labels show up constantly. A commission is custom work from your brief. A YCH is a pre-drawn composition. An adoptable is a character design for sale. A WIP is an unfinished stage you can still correct. A TOS is the written rules. Personal use is using the file yourself. A commercial license is permission to sell it on a product. None of these words changes the need for an artist’s name on the piece.",
          "Refpaw’s own terms use the plain version of this list: a named artist, a sketch you approve before color, a deposit to start, the balance at sketch approval, and a refund of that deposit if the sketch is still not right. If another seller uses the slang above, translate it back into those same questions before you compare their price with a listed ref sheet, icon or sticker pack.",
        ],
      },
    ],
  },
];

export function postBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
