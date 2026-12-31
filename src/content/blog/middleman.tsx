import Link from "next/link";
import { PostScreen } from "@/components/site/PostScreen";
import { screens } from "@/components/site/Screens";
import { paidJob } from "@/lib/content";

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
        You finally land on Friday at 3:30. She leaves work early for it. At
        4:15 she’s standing in her kitchen and there’s no plumber. She doesn’t
        call him, because she doesn’t know him. She calls you.
      </p>
      <p>
        So you apologize. Then you call him, and he got stuck on another job,
        and could he do Monday? Now you get to call her back.
      </p>

      <h2>What it costs you</h2>
      <p>
        Put your own numbers in, but say one small repair takes ten messages at
        three minutes each. That’s half an hour. Four repairs a year at 20
        finished homes is 80 repairs, or 40 hours. You spent a full work week
        passing along other people’s calendars, and nobody paid you for it.
      </p>
      <p>
        It doesn’t come as one week, either. It comes three minutes at a time,
        while you’re on a roof, at dinner, or in front of the inspector on the
        house you’re trying to finish.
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
        And your name is on the house. She hired you, so when a sub misses an
        appointment, you missed it. That part is fair. Being the only way for
        two other people to pick a day isn’t.
      </p>

      <h2>Why the usual fixes don’t hold up</h2>
      <p>
        <strong>You give her the plumber’s number.</strong> The texts stop, and
        so does everything you knew about the job. You can’t tell what he
        promised, what he charged, or whether he showed up. The next time she
        needs a plumber, she calls him and you never hear about it.
      </p>
      <p>
        <strong>You start a group text.</strong> All three of you can see it,
        but nobody owns it. There’s no deadline, the photo is forty messages
        up, and six months later you can’t find who said what.
      </p>
      <p>
        <strong>You hand it to somebody in the office.</strong> The texts go to
        their phone instead of yours. It’s the same back and forth, and now
        you’re paying for it.
      </p>

      <h2>How Afterkey gets you out of the middle</h2>
      <p>
        Afterkey is software for builders and remodelers, and it takes over
        once you’ve handed over the keys. Here’s that same shower.
      </p>
      <ul>
        <li>
          She sends the request, with a photo, through a portal with your
          company’s name on it. It asks how to get into the house, so nobody
          has to call about the gate code.
        </li>
        <li>
          It goes straight to your plumber. He opens it from a link, with no
          app and no login, and he has her address, her number and the photo.
        </li>
        <li>
          The two of them settle on a day in one thread. You can read every
          message, and you don’t have to answer any of them.
        </li>
        <li>
          That day he taps “on my way” or “running late,” and she hears it from
          him.
        </li>
        <li>
          If he goes quiet, he gets reminded. If he stays quiet, you hear about
          it and step in.
        </li>
        <li>
          When he’s done he sends photos, and all of it stays on that house’s
          record.
        </li>
      </ul>

      <PostScreen
        shot={screens.callback}
        caption="What the homeowner sees: a leak under the sink, and the plumber is on site. A real screen from the app, using our made-up demo company."
      />

      <h2>What you still control</h2>
      <p>
        Letting them talk to each other makes some builders nervous, and it
        should if you can’t see it. Here you can. You pick which sub gets which
        trade at each house. You set how long he has to answer. You decide
        what’s warranty and what’s billable. And you can step into any
        conversation whenever you want to.
      </p>
      <p>
        You also get one email at 7 each morning with what changed, what’s
        open, and what needs you. Most of the time, the dripping shower is one
        line in it.
      </p>

      <h2>The same setup can pay you</h2>
      <p>
        If the shower is under warranty, the repair stays free for her. But
        that house will need other work, and now she knows where to ask.
      </p>
      <p>
        Say next month she wants two outlets on the patio. The request takes
        the same path, only this time it’s a paid job. Your electrician quotes
        ${paidJob.subPrice}. Your markup adds ${paidJob.markup}. She approves $
        {paidJob.bankPrice}, which is the price for paying by bank with
        processing included, before he starts. When the job is done, $
        {paidJob.subPrice} goes to him and ${paidJob.markup} goes to you.
      </p>
      <p>
        You didn’t make a phone call. And she still thinks of you as the person
        who takes care of her house, which is who you want to be when she’s
        ready for the basement.
      </p>
      <p>
        <Link href="/how-it-works">See a paid job from start to finish</Link>,
        or read{" "}
        <Link href="/use-cases/home-service-business">
          how builders make money after closing
        </Link>
        .
      </p>

      <h2>Questions builders ask</h2>
      <h3>What if my sub won’t use another app?</h3>
      <p>
        There isn’t one for him to use. He gets an email with a link to the
        job, and with the texting add-on he can get it as a text. He taps it
        and the job is there. If he never opens it, he gets reminded, and then
        you’re told.
      </p>
      <h3>What if she keeps texting me anyway?</h3>
      <p>
        Some will, at first. Send her the link to her portal, or put the
        request in for her yourself. Either way it goes to the sub from there,
        and you’re not the one setting up the visit.
      </p>
      <h3>Will my homeowner think she’s been handed off?</h3>
      <p>
        The portal has your name, logo and colors on it, and the person who
        shows up is the sub you chose. Receipts carry a small “Powered by
        Afterkey” line. What she notices is that she asked you for something
        and it got done.
      </p>
    </>
  );
}
