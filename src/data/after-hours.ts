import type { AfterHoursItem } from "./types";
import oneArrangedMurder from "@/assets/after-hours/one-arranged-murder.jpg";
import teachYouALesson from "@/assets/after-hours/teach-you-a-lesson.jpg";
import aaryan from "@/assets/after-hours/aaryan.jpg";
import iKnowWhatYouDidLastSummer from "@/assets/after-hours/i-know-what-you-did-last-summer.jpg";
import subwaySurfers from "@/assets/after-hours/subway-surfers.jpg";

export const afterHours: AfterHoursItem[] = [
  {
    category: "Currently reading",
    title: "One Arranged Murder",
    subtitle: "Novel by Chetan Bhagat",
    poster: oneArrangedMurder,
    alt: "One Arranged Murder book cover by Chetan Bhagat",
    objectPosition: "center",
  },
  {
    category: "Current K-drama",
    title: "Teach You a Lesson",
    subtitle: "",
    poster: teachYouALesson,
    alt: "Teach You a Lesson series poster",
    objectPosition: "center top",
  },
  {
    category: "Favourite crime thriller",
    title: "Aaryan",
    subtitle: "Tamil film",
    poster: aaryan,
    alt: "Aaryan Tamil film poster",
    objectPosition: "center top",
  },
  {
    category: "Horror recommendation",
    title: "I Know What You Did Last Summer",
    subtitle: "",
    poster: iKnowWhatYouDidLastSummer,
    alt: "I Know What You Did Last Summer horror poster",
    objectPosition: "center",
  },
  {
    category: "Brain reset",
    title: "Subway Surfers",
    subtitle: "",
    poster: subwaySurfers,
    alt: "Subway Surfers promotional artwork",
    objectPosition: "center top",
  },
];

export const afterHoursTagline = "Stories, suspense and the occasional endless Subway Surfers run.";
