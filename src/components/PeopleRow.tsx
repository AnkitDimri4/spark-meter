import {
  Blur,
  BlurMask,
  Circle,
  Fill,
  Group,
  Image as SkiaImage,
  LinearGradient,
  Paint,
  Path,
  rect,
  rrect,
  useImage,
} from '@shopify/react-native-skia';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { s } from '../theme/scale';
import { type } from '../theme/type';
import { Artwork } from './skia/Artwork';
import { DashedSquircle } from './skia/DashedSquircle';
import { GlassEdge } from './skia/GlassEdge';
import { GRADIENT_END, GRADIENT_START, gradientMatrix } from './skia/gradient';
import { DropShadows } from './skia/shapes';
import { squirclePath } from './skia/squircle';

export type Person = {
  name: string;
  photo: number;
  /** Where the photo sits inside its circle. */
  crop: { x: number; y: number; width: number; height: number };
  /** How far the name sits from the middle of the circle in the design. */
  nameShift: { x: number; y: number };
};

type Props = { selected: Pick<Person, 'name' | 'photo'>; others: readonly Person[] };

export function PeopleRow({ selected, others }: Props) {
  return (
    <View style={styles.row}>
      <SelectedPerson {...selected} />
      {others.map((person) => (
        <OtherPerson key={person.name} {...person} />
      ))}
      <AddPerson />
    </View>
  );
}

const PHOTO = { width: 87.701, height: 84.71, radius: 28 };
const NAME_TAG = { width: 88, height: 27, radius: 13.5 };
const NAME_TAG_TOP = 75;

function SelectedPerson({ name, photo }: Pick<Person, 'name' | 'photo'>) {
  const image = useImage(photo);
  const picture = (
    <>
      <Group clip={photoOutline}>
        <Fill color={colors.photoEmpty} />
        <SkiaImage image={image} x={-0.382} y={0.313} width={PHOTO.width} height={PHOTO.height} fit="fill" />
      </Group>
      <DashedSquircle box={PHOTO} color={colors.dash} strokeWidth={1.995} dash={4} gap={4} />
    </>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      accessibilityState={{ selected: true }}
      style={styles.selected}
    >
      <Artwork width={PHOTO.width} height={NAME_TAG_TOP + NAME_TAG.height} bleed={4}>
        <Path path={photoOutline} transform={[{ translateY: 1.244 }]} color={colors.photoShadow}>
          <BlurMask blur={0.622} style="normal" />
        </Path>
        {picture}
        {/* Frosted glass: the same picture again, blurred, on the colour of the sheet. */}
        <Group clip={nameTagOutline}>
          <Fill color={colors.sheetMiddle} />
          <Group layer={frosted}>{picture}</Group>
          <Fill color={colors.frost} />
        </Group>
        <Group transform={[{ translateY: NAME_TAG_TOP }]}>
          <GlassEdge box={NAME_TAG} strength={0.5} />
        </Group>
      </Artwork>
      <View style={styles.selectedName}>
        <Text allowFontScaling={false} style={type.selectedName}>
          {name}
        </Text>
      </View>
    </Pressable>
  );
}

const photoOutline = squirclePath(PHOTO);
const nameTagOutline = rrect(
  rect(0, NAME_TAG_TOP, NAME_TAG.width, NAME_TAG.height),
  NAME_TAG.radius,
  NAME_TAG.radius,
);
const frosted = (
  <Paint>
    <Blur blur={3} />
  </Paint>
);

const CIRCLE = { width: 78, height: 76, radius: 38 };

function OtherPerson({ name, photo, crop, nameShift }: Person) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      style={({ pressed }) => [styles.other, pressed && styles.pressed]}
    >
      <Artwork {...CIRCLE} bleed={4}>
        <DropShadows box={CIRCLE} shadows={[{ x: 0, y: 1.4, blur: 1.4, color: colors.photoShadow }]} />
      </Artwork>
      <View style={styles.circle}>
        <Image
          source={photo}
          contentFit="cover"
          blurRadius={0.5}
          style={{ position: 'absolute', left: s(crop.x), top: s(crop.y), width: s(crop.width), height: s(crop.height) }}
        />
        <View style={styles.dim} />
      </View>
      <View style={[styles.otherName, { transform: [{ translateX: s(nameShift.x) }, { translateY: s(nameShift.y) }] }]}>
        <Text allowFontScaling={false} style={type.name}>
          {name}
        </Text>
      </View>
    </Pressable>
  );
}

const ADD = { width: 74.676, height: 74.676, radius: 37.338 };

function AddPerson() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Add someone"
      style={({ pressed }) => [styles.add, pressed && styles.pressed]}
    >
      <Artwork {...ADD} bleed={1}>
        <Circle c={{ x: ADD.radius, y: ADD.radius }} r={ADD.radius} opacity={0.41}>
          <LinearGradient
            start={GRADIENT_START}
            end={GRADIENT_END}
            matrix={gradientMatrix([[0.411, 0.883, -0.185], [-0.883, 0.411, 0.728]], ADD.width, ADD.height)}
            colors={['#797979', colors.black]}
          />
        </Circle>
        <GlassEdge box={ADD} strength={0.55} />
        <Path path="M 37.34 26.81 V 47.87 M 26.81 37.34 H 47.87" style="stroke" strokeWidth={4.607} strokeCap="round">
          <LinearGradient start={{ x: 0, y: 26.81 }} end={{ x: 0, y: 47.87 }} colors={[colors.white, '#BD92FF']} />
        </Path>
      </Artwork>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: s(11), paddingLeft: s(20), height: s(PHOTO.height) },
  pressed: { opacity: 0.8 },

  selected: { width: s(PHOTO.width), height: s(PHOTO.height) },
  selectedName: {
    position: 'absolute',
    top: s(NAME_TAG_TOP - 0.63),
    width: s(NAME_TAG.width),
    height: s(NAME_TAG.height),
    alignItems: 'center',
    justifyContent: 'center',
  },

  other: { width: s(CIRCLE.width), height: s(CIRCLE.height) },
  circle: { ...StyleSheet.absoluteFill, borderRadius: s(CIRCLE.radius), overflow: 'hidden' },
  dim: { ...StyleSheet.absoluteFill, backgroundColor: colors.photoDim },
  otherName: { position: 'absolute', top: s(78.6), width: '100%', alignItems: 'center' },

  add: { width: s(ADD.width), height: s(ADD.height) },
});
