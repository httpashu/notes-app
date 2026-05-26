import { Platform } from "react-native";
import * as Haptics from "expo-haptics";

const isNative = Platform.OS !== "web";

export async function impactFeedback(
  style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Medium
) {
  if (!isNative) return;
  await Haptics.impactAsync(style);
}

export async function notificationFeedback(
  type: Haptics.NotificationFeedbackType
) {
  if (!isNative) return;
  await Haptics.notificationAsync(type);
}
