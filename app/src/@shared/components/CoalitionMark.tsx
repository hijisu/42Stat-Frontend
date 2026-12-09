import { Theme, useTheme } from '@emotion/react';
import styled from '@emotion/styled';

import type { Coalition } from '@shared/types/Coalition';
import ft_logo from '@shared/assets/logo/ft-logo.svg';
import { ALT } from '@shared/constants/accessibility';
import { Image } from '@shared/ui-kit';

type CoalitionMarkProps = {
  coalition?: Coalition | null;
  size?: string;
};

// TODO: 로드되기 전까지 coalition.color로 뒤에 띄워주기
export const CoalitionMark = ({
  coalition,
  size = '18px',
}: CoalitionMarkProps) => {
  const theme = useTheme();

  const { imgUrl, imgFallbackUrl, backgroundColor } =
    getCoalitionImgUrlByCoalition(theme, coalition);

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>,
  ) => {
    e.currentTarget.src = imgFallbackUrl;
  };

  return (
    <StyledCoalitionMark
      src={imgUrl}
      alt={
        coalition != null ? ALT.COALITION_LOGO_OF(coalition.name) : ALT.LOGO_42
      }
      onError={handleImageError}
      style={{
        width: size,
        height: size,
        backgroundColor,
      }}
    />
  );
};

const getCoalitionImgUrlByCoalition = (
  theme: Theme,
  coalition?: Coalition | null,
) => {
  if (
    coalition == null ||
    coalition.imgUrl == null ||
    coalition.color == null
  ) {
    return {
      imgUrl: ft_logo,
      imgFallbackUrl: ft_logo,
      backgroundColor: theme.colors.mono.white,
    };
  }
  return {
    imgUrl: coalition.imgUrl,
    imgFallbackUrl: ft_logo,
    backgroundColor: coalition.color,
  };
};

const StyledCoalitionMark = styled(Image)`
  object-fit: cover;
  border-radius: ${({ theme }) => theme.radius.circle};
`;
