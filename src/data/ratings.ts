export interface Rating {
  stars: number;
  source: string;
}

const ratings: Rating[] = [
  {
    stars: 5,
    source: "Reviews",
  },
  {
    stars: 5,
    source: "Report Guru",
  },
  {
    stars: 5,
    source: "BestTech",
  },
];

export default ratings;
