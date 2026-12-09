import dayjs from 'dayjs';

import type { Promo } from '@shared/types/Promo';
import { CaptionText, HStack, SelectItem, Text } from '@shared/ui-kit';

type PromoSelectListItemProps = {
  item: Promo;
};

export const PromoSelectListItem = ({ item }: PromoSelectListItemProps) => {
  const { promo, name, beginAt } = item;

  return (
    <SelectItem value={promo.toString()} renderValue={name}>
      <HStack spacing="2rem">
        <Text>{name}</Text>
        <CaptionText>{dayjs(beginAt).format('YYYY. MM. DD.')}</CaptionText>
      </HStack>
    </SelectItem>
  );
};
