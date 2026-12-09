import { useContext } from 'react';

import { useTheme } from '@emotion/react';
import styled from '@emotion/styled';
import { truncate } from 'lodash-es';

import coalition_black_cover from '@shared/assets/coalition/cover/coalition-black-cover.jpg';
import { ALT } from '@shared/constants/accessibility';
import type { Coalition } from '@shared/types/Coalition';
import {
  Avatar,
  H3BoldText,
  HStack,
  MediumText,
  Text,
  VStack,
} from '@shared/ui-kit';
import { titleCase } from '@shared/utils/formatters/titleCase';
import { getTitleWithLogin } from '@shared/utils/getTitleWithLogin';
import { Desktop, TabletAndBelow } from '@shared/utils/react-responsive/Device';

import { UserProfileContext } from '@/Profile/contexts/UserProfileContext';

export const UserProfile = () => {
  const theme = useTheme();
  const userProfile = useContext(UserProfileContext);

  const { login, imgUrl, titles, coalition, grade, level, displayname } =
    userProfile;
  const titleWithLogin = getTitleWithLogin(titles, login);

  const { backgroundUrl, backgroundFallbackUrl } =
    getCoalitionBackgroundUrlByCoalition(coalition);

  return (
    <Layout
      backgroundUrl={backgroundUrl}
      backgroundFallbackUrl={backgroundFallbackUrl}
    >
      <Desktop>
        <HStack h="100%" spacing="4rem">
          <Avatar
            size="xl"
            name={login}
            src={imgUrl}
            alt={ALT.AVATAR_OF(login)}
          />
          <H3BoldText color={theme.colors.mono.absolute.white}>
            {titleCase(grade)}
          </H3BoldText>
          <H3BoldText color={theme.colors.mono.absolute.white}>
            {titleCase(displayname)}
          </H3BoldText>
          <MediumText color={theme.colors.mono.absolute.white}>
            {truncate(titleWithLogin, { length: 52 })}
          </MediumText>
          <HStack align="baseline">
            <Text color={theme.colors.mono.absolute.white}>lv.</Text>
            <H3BoldText color={theme.colors.mono.absolute.white}>
              {level.toFixed(2)}
            </H3BoldText>
          </HStack>
        </HStack>
      </Desktop>
      <TabletAndBelow>
        <HStack h="100%" spacing="4rem">
          <VStack>
            <Avatar
              size="2xl"
              name={login}
              src={imgUrl}
              alt={ALT.AVATAR_OF(login)}
            />
          </VStack>
          <VStack w="15rem" spacing="1rem" style={{ textAlign: 'center' }}>
            <H3BoldText color={theme.colors.mono.absolute.white}>
              {titleCase(grade)}
            </H3BoldText>
            <H3BoldText color={theme.colors.mono.absolute.white}>
              {titleCase(displayname)}
            </H3BoldText>
            <MediumText color={theme.colors.mono.absolute.white}>
              {truncate(titleWithLogin, { length: 52 })}
            </MediumText>
            <HStack align="baseline">
              <Text color={theme.colors.mono.absolute.white}>lv.</Text>
              <H3BoldText color={theme.colors.mono.absolute.white}>
                {level.toFixed(2)}
              </H3BoldText>
            </HStack>
          </VStack>
        </HStack>
      </TabletAndBelow>
    </Layout>
  );
};

type LayoutProps = {
  backgroundUrl: string;
  backgroundFallbackUrl: string;
};

const Layout = styled.div<LayoutProps>`
  background-image: ${({ backgroundUrl, backgroundFallbackUrl }) =>
    `url(${backgroundUrl}), url(${backgroundFallbackUrl})`};
  background-size: cover;
  background-position: center;
  border-radius: ${({ theme }) => theme.radius.md};
  user-select: none;
  width: 100%;
  min-height: 102px;
  transition: all 0.2s;

  padding: 2rem 0;
`;

const getCoalitionBackgroundUrlByCoalition = (coalition?: Coalition | null) => {
  if (coalition == null || coalition.coverUrl == null) {
    return {
      backgroundUrl: coalition_black_cover,
      backgroundFallbackUrl: coalition_black_cover,
    };
  }
  return {
    backgroundUrl: coalition.coverUrl,
    backgroundFallbackUrl: coalition_black_cover,
  };
};
