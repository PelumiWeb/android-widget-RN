import { useEffect, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AndroidWidgets, { WidgetCanvas } from "react-native-android-widgets";

const WIDGET_NAME = "wallet_widget";

// Demo data: a small "wallet" whose balance the user can change in the app.
// Every change re-renders the hidden WidgetCanvas, which captures it to a
// bitmap and pushes it to the home-screen widget.
const STEP = 2500;

function formatNaira(amount: number) {
  return "₦" + amount.toLocaleString("en-NG");
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" });
}

export default function App() {
  const [balance, setBalance] = useState(125000);
  const [updatedAt, setUpdatedAt] = useState(new Date());
  const [lastTap, setLastTap] = useState<string | null>(null);

  useEffect(() => {
    AndroidWidgets.registerWidget({
      name: WIDGET_NAME,
      label: "Wallet",
      minWidth: 250,
      minHeight: 110,
    });

    // Fired when the user taps the widget on the home screen.
    const unsubscribe = AndroidWidgets.onWidgetClick((event) => {
      setLastTap(`Widget #${event.widgetId} tapped (${event.action})`);
    });
    return unsubscribe;
  }, []);

  const changeBalance = (delta: number) => {
    setBalance((b) => Math.max(0, b + delta));
    setUpdatedAt(new Date());
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>Home-screen widget demo</Text>
      <Text style={styles.subtitle}>
        Change the balance here. The widget on your home screen updates.
      </Text>

      {/* The same card the widget shows, so viewers can compare. */}
      <WalletCard balance={balance} updatedAt={updatedAt} />

      <View style={styles.row}>
        <Button label={`− ${formatNaira(STEP)}`} onPress={() => changeBalance(-STEP)} />
        <Button label={`+ ${formatNaira(STEP)}`} onPress={() => changeBalance(STEP)} />
      </View>

      <Text style={styles.hint}>
        Add it: long-press the home screen → Widgets → Widgets Example.
      </Text>
      {lastTap ? <Text style={styles.tap}>{lastTap}</Text> : null}

      {/* Invisible: rendered off-screen, captured, and sent to the widget. */}
      <WidgetCanvas
        widgetName={WIDGET_NAME}
        width={500}
        height={220}
        clickAction="open_wallet"
        deps={[balance, updatedAt.getTime()]}
      >
        <WalletCard balance={balance} updatedAt={updatedAt} fill />
      </WidgetCanvas>
    </SafeAreaView>
  );
}

function WalletCard({
  balance,
  updatedAt,
  fill = false,
}: {
  balance: number;
  updatedAt: Date;
  // In the widget canvas the card fills the captured area instead of
  // using its on-screen preview size.
  fill?: boolean;
}) {
  return (
    <View style={[styles.card, fill && styles.cardFill]}>
      <Text style={styles.cardLabel}>Wallet balance</Text>
      <Text style={styles.cardBalance}>{formatNaira(balance)}</Text>
      <Text style={styles.cardMeta}>Updated {formatTime(updatedAt)}</Text>
    </View>
  );
}

function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0B0F14", padding: 24, paddingTop: 64 },
  title: { color: "#F5F7FA", fontSize: 24, fontWeight: "700" },
  subtitle: { color: "#8A94A3", fontSize: 15, marginTop: 6, marginBottom: 24 },
  card: {
    width: 500 / 1.6,
    height: 220 / 1.6,
    borderRadius: 20,
    padding: 18,
    backgroundColor: "#12372A",
    justifyContent: "space-between",
  },
  cardFill: { width: "100%", height: "100%", borderRadius: 0, padding: 28 },
  cardLabel: { color: "#9FD8B8", fontSize: 13, fontWeight: "600" },
  cardBalance: { color: "#FFFFFF", fontSize: 32, fontWeight: "800" },
  cardMeta: { color: "#9FD8B8", fontSize: 12 },
  row: { flexDirection: "row", gap: 12, marginTop: 20 },
  button: {
    flex: 1,
    backgroundColor: "#1E2630",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonPressed: { opacity: 0.7 },
  buttonText: { color: "#F5F7FA", fontSize: 16, fontWeight: "600" },
  hint: { color: "#8A94A3", fontSize: 13, marginTop: 24 },
  tap: { color: "#9FD8B8", fontSize: 13, marginTop: 8 },
});
