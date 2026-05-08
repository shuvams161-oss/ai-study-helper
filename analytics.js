export function calculateReward(scorePercent) {

  let rewards = [
    { type: "common", xp: 50, chance: 50 },
    { type: "uncommon", xp: 60, chance: 25 },
    { type: "rare", xp: 70, chance: 15 },
    { type: "epic", xp: 100, chance: 8 },
    { type: "legendary", xp: 150, chance: 2 }
  ];

  if (scorePercent > 90) {
    rewards[4].chance += 10;
  }

  let rand = Math.random() * 100;

  let cumulative = 0;

  for (let reward of rewards) {
    cumulative += reward.chance;

    if (rand <= cumulative) {
      return reward;
    }
  }

  return rewards[0];
}