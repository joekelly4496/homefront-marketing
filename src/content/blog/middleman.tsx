import Link from "next/link";
import { PostScreen } from "@/components/site/PostScreen";
import { screens } from "@/components/site/Screens";

export default function Middleman() {
  return (
    <>
      <p>
        A homeowner texts you that the shower is dripping. You text the
        plumber. He can do Thursday, or Friday morning. She works Thursday, and
        Friday only works after 3. So you text him again. By now it’s Tuesday
        night, you’ve sent six texts, and nobody has touched the shower.
      </p>
      <p>
        Then he doesn’t show. She took the afternoon off for it, and she
        doesn’t call the plumber. She calls you, and you apologize for an
        appointment somebody else missed.
      </p>

      <h2>What it costs you</h2>
      <p>
        Put your own numbers in, but say one small repair takes ten messages at
        three minutes each. That’s half an hour. Four repairs a year at 20
        finished homes is 80 repairs, or 40 hours. You spent a full work week
        passing along other people’s calendars, and nobody paid you for it.
      </p>
      <p>
        There’s a bigger cost that never shows up as hours. When she’s ready to
        finish the basement, she’ll remember who kept her waiting on the
        shower. As far as she’s concerned, that was you.
      </p>

      <h2>Why it always lands on you</h2>
      <p>
        She has one number, and it’s yours. He has one contact at that house,
        and that’s you too. Neither of them can move without going through your
        phone.
      </p>
      <p>
        You could hand her the plumber’s number. Then you don’t know what he
        promised, what he charged, or whether he showed up. And the next time
        she needs a plumber, she calls him and you never hear about it.
      </p>

      <h2>How Afterkey gets you out of the middle</h2>
      <p>
        Afterkey is software for builders and remodelers, and it takes over
        once you’ve handed over the keys. Here’s that same shower.
      </p>
      <ul>
        <li>
          She sends the request, with a photo, through a portal with your
          company’s name on it.
        </li>
        <li>
          It goes straight to your plumber. He opens it from a link, with no
          app and no login.
        </li>
        <li>
          The two of them settle on a day in one thread. You can read every
          message, and you don’t have to answer any of them.
        </li>
        <li>
          That morning he taps “on my way” or “running late,” and she hears it
          from him.
        </li>
        <li>
          If he goes quiet, he gets reminded. If he stays quiet, you hear about
          it and step in.
        </li>
      </ul>

      <PostScreen
        shot={screens.callback}
        caption="What the homeowner sees: a leak under the sink, and the plumber is on site. A real screen from the app, using our made-up demo company."
      />

      <h2>The same setup can pay you</h2>
      <p>
        If the shower is under warranty, the repair stays free for her. But
        that house will need other work, and now she knows where to ask.
      </p>
      <p>
        Say next month she wants two outlets on the patio. The request takes
        the same path, only this time your electrician quotes it and your
        markup goes on top. She approves the price before he starts. Once the
        job is done, the payment splits between the two of you.{" "}
        <Link href="/how-it-works">See a paid job from start to finish</Link>,
        or read{" "}
        <Link href="/use-cases/home-service-business">
          how builders make money after closing
        </Link>
        .
      </p>
    </>
  );
}
