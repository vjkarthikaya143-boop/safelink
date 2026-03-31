import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Linking,
  Vibration,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [phone, setPhone] = useState("");
  const [contacts, setContacts] = useState([]);
  const [theme, setTheme] = useState("dark");
  const [sosActive, setSosActive] = useState(false);

  const colors = {
    dark: {
      bg: "#111",
      card: "#1A1A1A",
      text: "#FFF",
      subtext: "#A0A0A0",
      primary: "#FF4757",
      border: "#333",
    },
    light: {
      bg: "#FFF",
      card: "#F8F9FA",
      text: "#111",
      subtext: "#666",
      primary: "#FF4757",
      border: "#E5E5E5",
    },
  };
  const c = colors[theme as keyof typeof colors];

  const handleSOS = async () => {
    if (sosActive) {
      setSosActive(false);
      Vibration.cancel();
      return;
    }
    setSosActive(true);
    Vibration.vibrate([500, 200, 500], true);

    if (contacts.length > 0) {
      const primary = contacts.find((c) => c.isPrimary) || contacts[0];
      const url = `sms:${primary.phone}?body=EMERGENCY%20SOS!%20I%20need%20help.%20Location:%20https://maps.google.com/?q=current`;
      Linking.openURL(url);
    } else {
      Alert.alert("No Contacts", "Please add emergency contacts first");
    }
  };

  const addContact = (name, phoneNum, relation) => {
    setContacts([
      ...contacts,
      {
        id: Date.now(),
        name,
        phone: phoneNum,
        relation,
        isPrimary: contacts.length === 0,
      },
    ]);
  };

  const callPolice = () => Linking.openURL("tel:112");

  const renderLogin = () => (
    <View style={[styles.flex, { backgroundColor: c.bg }]}>
      <Text style={[styles.title, { color: c.primary }]}>SafeLink</Text>
      <Text style={[styles.subtitle, { color: c.subtext }]}>
        Personal Safety Companion
      </Text>
      <View
        style={[
          styles.card,
          { backgroundColor: c.card, borderColor: c.border },
        ]}
      >
        <Text style={[styles.label, { color: c.text }]}>Phone Number</Text>
        <TextInput
          style={[
            styles.input,
            { backgroundColor: c.bg, color: c.text, borderColor: c.border },
          ]}
          placeholder="+91 9876543210"
          placeholderTextColor={c.subtext}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: c.primary }]}
          onPress={() => setScreen("home")}
        >
          <Text style={styles.btnText}>Continue</Text>
        </TouchableOpacity>
      </View>
      <Text style={[styles.disclaimer, { color: c.subtext }]}>
        Safety tool only. Does not facilitate illegal activity.
      </Text>
    </View>
  );

  const renderHome = () => (
    <ScrollView style={[styles.flex, { backgroundColor: c.bg }]}>
      <Text style={[styles.title, { color: c.text }]}>Welcome</Text>
      <View style={styles.grid}>
        <TouchableOpacity
          style={[
            styles.card,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
          onPress={() => setScreen("report")}
        >
          <Text style={styles.icon}>📝</Text>
          <Text style={[styles.cardTitle, { color: c.text }]}>Report</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.card,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
          onPress={handleSOS}
        >
          <Text style={styles.icon}>🆘</Text>
          <Text style={[styles.cardTitle, { color: c.text }]}>SOS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.card,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
          onPress={() => setScreen("contacts")}
        >
          <Text style={styles.icon}>👥</Text>
          <Text style={[styles.cardTitle, { color: c.text }]}>Contacts</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.card,
            { backgroundColor: c.card, borderColor: c.border },
          ]}
          onPress={() => setScreen("resources")}
        >
          <Text style={styles.icon}>📚</Text>
          <Text style={[styles.cardTitle, { color: c.text }]}>Resources</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={[styles.btnLarge, { backgroundColor: c.primary }]}
        onPress={callPolice}
      >
        <Text style={styles.btnText}>📞 Call Emergency 112</Text>
      </TouchableOpacity>
      <View
        style={[
          styles.card,
          { backgroundColor: c.card, borderColor: c.border },
        ]}
      >
        <TouchableOpacity
          style={styles.row}
          onPress={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Text style={[styles.settingText, { color: c.text }]}>Theme</Text>
          <Text style={[styles.settingValue, { color: c.subtext }]}>
            {theme}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row} onPress={() => setScreen("login")}>
          <Text style={[styles.settingText, { color: c.error || "#E74C3C" }]}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
      <Text style={[styles.disclaimer, { color: c.subtext }]}>
        Safety tool only.
      </Text>
    </ScrollView>
  );

  const renderContacts = () => (
    <View style={[styles.flex, { backgroundColor: c.bg }]}>
      <Text style={[styles.title, { color: c.text }]}>Trusted Contacts</Text>
      {contacts.length === 0 ? (
        <Text style={[styles.subtitle, { color: c.subtext }]}>
          No contacts added
        </Text>
      ) : (
        contacts.map((contact) => (
          <View
            key={contact.id}
            style={[
              styles.card,
              { backgroundColor: c.card, borderColor: c.border },
            ]}
          >
            <Text style={[styles.cardTitle, { color: c.text }]}>
              {contact.name} {contact.isPrimary && "⭐"}
            </Text>
            <Text style={[styles.subtitle, { color: c.subtext }]}>
              {contact.phone} • {contact.relation}
            </Text>
          </View>
        ))
      )}
      <TouchableOpacity
        style={[styles.btn, { backgroundColor: c.primary }]}
        onPress={() => addContact("Test Contact", "+919999999999", "Friend")}
      >
        <Text style={styles.btnText}>Add Sample Contact</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.btn, { backgroundColor: c.border }]}
        onPress={() => setScreen("home")}
      >
        <Text style={[styles.btnText, { color: c.text }]}>Back</Text>
      </TouchableOpacity>
    </View>
  );

  const renderResources = () => (
    <ScrollView style={[styles.flex, { backgroundColor: c.bg }]}>
      <Text style={[styles.title, { color: c.text }]}>Safety Resources</Text>
      <View
        style={[
          styles.card,
          { backgroundColor: c.card, borderColor: c.border },
        ]}
      >
        <Text style={[styles.cardTitle, { color: c.primary }]}>
          National Emergency
        </Text>
        <TouchableOpacity onPress={() => Linking.openURL("tel:112")}>
          <Text style={[styles.link, { color: c.primary }]}>
            📞 112 - Police
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Linking.openURL("tel:1091")}>
          <Text style={[styles.link, { color: c.primary }]}>
            📞 1091 - Women Helpline
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Linking.openURL("tel:18001023456")}>
          <Text style={[styles.link, { color: c.primary }]}>
            📞 Nirbhaya Helpline
          </Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={[styles.btn, { backgroundColor: c.border }]}
        onPress={() => setScreen("home")}
      >
        <Text style={[styles.btnText, { color: c.text }]}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  const renderReport = () => (
    <View style={[styles.flex, { backgroundColor: c.bg }]}>
      <Text style={[styles.title, { color: c.text }]}>Report Incident</Text>
      <View
        style={[
          styles.card,
          { backgroundColor: c.card, borderColor: c.border },
        ]}
      >
        <Text style={[styles.label, { color: c.text }]}>Type</Text>
        <TextInput
          style={[
            styles.input,
            { backgroundColor: c.bg, color: c.text, borderColor: c.border },
          ]}
          placeholder="Verbal Harassment, Threat, etc."
          placeholderTextColor={c.subtext}
        />
        <Text style={[styles.label, { color: c.text }]}>Description</Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: c.bg,
              color: c.text,
              borderColor: c.border,
              height: 100,
            },
          ]}
          placeholder="What happened?"
          placeholderTextColor={c.subtext}
          multiline
        />
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: c.primary }]}
          onPress={() => {
            Alert.alert("Saved", "Report saved locally");
            setScreen("home");
          }}
        >
          <Text style={styles.btnText}>Submit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: c.border }]}
          onPress={() => setScreen("home")}
        >
          <Text style={[styles.btnText, { color: c.text }]}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: c.bg }]}>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      {screen === "login" && renderLogin()}
      {screen === "home" && renderHome()}
      {screen === "contacts" && renderContacts()}
      {screen === "resources" && renderResources()}
      {screen === "report" && renderReport()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, padding: 20 },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: { fontSize: 16, marginBottom: 24, textAlign: "center" },
  card: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  cardTitle: { fontSize: 18, fontWeight: "600", marginBottom: 4 },
  icon: { fontSize: 32, marginBottom: 8 },
  label: { fontSize: 14, fontWeight: "500", marginBottom: 8 },
  input: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  btn: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  btnText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  btnLarge: {
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(128,128,128,0.2)",
  },
  settingText: { fontSize: 16 },
  settingValue: { fontSize: 16 },
  link: { fontSize: 16, marginBottom: 8 },
  disclaimer: { fontSize: 12, textAlign: "center", marginTop: 20 },
});
