import { gql } from '@shared/__generated__';

export const GET_LEADERBOARD_LIST = gql(/* GraphQL */ `
  query GetLeaderboardList {
    getLeaderboardMetadata {
      promoList {
        promo
        name
        beginAt
      }
      coalitionList {
        id
        name
        imgUrl
        coverUrl
        color
      }
    }
  }
`);
