import { client } from "@/config/client";

export interface Review {
  id: number;
  name: string;
  date: string;
  rating: 5;
  text: string;
}

export const reviewsSummary = {
  totalReviews: 10,
  averageRating: 5.0,
  fiveStarPercentage: 100,
  googleReviewUrl: "#",
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Tasmin Moss",
    date: "2 years ago",
    rating: 5,
    text: "Jake and Dan cleared, tidied and weeded a very overgrown garden for me. They are friendly, professional and listened to exactly what I wanted done. They worked so hard and quickly and the end result is fantastic. I wouldn't hesitate to use them again or recommend them. Jake also did some jet washing for me which looks great.",
  },
  {
    id: 2,
    name: "S HB",
    date: "2 years ago",
    rating: 5,
    text: "Jake is really reliable. He always arrives on time and works really hard. He also checks what you want done each time then checks you are happy with what he has done before he leaves. His prices are very reasonable. He's cleaned our patio and done a great job on our garden. He's worked wonders!",
  },
  {
    id: 3,
    name: "Tami Kent",
    date: "2 years ago",
    rating: 5,
    text: "Highly recommend Jake for all your gardening and jet washing needs. He's done amazing jobs on my current and previous home and I don't hesitate to recommend him to my neighbours friends and family. A lovely guy too!",
  },
  {
    id: 4,
    name: "Becky Rae",
    date: "2 years ago",
    rating: 5,
    text: "Couldn't be happier with the outcome & hardwork that was put in, Jake made the most effort to make sure the job was done to the best standards & completed the job no matter what. Definitely be a returning customer.",
  },
  {
    id: 5,
    name: "Katie McCaughey",
    date: "a year ago",
    rating: 5,
    text: "Jake did a fantastic job on my patio and decking today as well as a tidy up of front garden. No gimmicks just friendly, honest prices and hard work. Highly recommend and will definitely be using again.",
  },
  {
    id: 6,
    name: "Jacqueline Kilgour",
    date: "a year ago",
    rating: 5,
    text: "Thank you so much Jake and your helper Danny. Both of you did an amazing job of my Garden. When I got home I was absolutely gobsmacked that you got rid of all those weeds coming over my fence.",
  },
  {
    id: 7,
    name: "Joanne Harman",
    date: "2 years ago",
    rating: 5,
    text: "Jake has looked after our garden for over a year now. Always on time. Tidys up after himself. Generally great guy! Has jetwashed twice. Nothings ever too much! Highly recommended!",
  },
  {
    id: 8,
    name: "Catherine Howard",
    date: "a year ago",
    rating: 5,
    text: "Jake and Terry are amazing! Arrived on time, cracked straight on and worked so quickly. They did loads in less than an hour! Clear and quick communication. Highly recommended!",
  },
];
