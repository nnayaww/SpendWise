import React, { JSX } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

export default function PrivacyScreen(): JSX.Element {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={22} color="#1C1C1E" />
        </Pressable>
        <Text style={styles.title}>Privacy Policy</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.paragraph}>
        Privacy Policy for Spenwise {'\n'}
        </Text>

        <Text style={styles.paragraph}>
        
Welcome to Spenwise.
Your privacy is important to us. This Privacy Policy explains how we collect, use, store, and protect your information when you use the Spenwise receipt management application.

By using Spenwise, you agree to the practices described in this Privacy Policy. {'\n'}
1. Information We Collect {'\n'}

Personal Information {'\n'}

We may collect the following personal information: {'\n'}

Name or username {'\n'}
Email address {'\n'}
Login credentials (if account creation is required)

Receipt Information {'\n'}

To provide receipt management features, Spenwise collects and stores: {'\n'}

Receipt images (photos or scans)
Merchant or store names {'\n'}
Purchase dates
Transaction amounts and currencies {'\n'}
Categories, notes, or tags you add

Device & Usage Information {'\n'}       

We may collect limited technical information such as: {'\n'}

Device type and operating system {'\n'}
App version {'\n'}
Crash reports and performance logs {'\n'}

2. How We Use Your Information {'\n'}

We use the collected information to: {'\n'}

Capture, store, and organize receipts {'\n'}
Enable receipt search, filtering, and reporting {'\n'}
Improve app performance and user experience
Ensure security and prevent unauthorized access {'\n'}
Provide customer support and app updates {'\n'}

3. Permissions {'\n'}

Spenwise may request access to: {'\n'}

Camera to scan or photograph receipts Storage / Photos to upload and save receipt images

These permissions are used only for receipt-related functionality. You can manage or revoke these permissions in your device settings. {'\n'}

4. Data Storage and Security {'\n'}   

We implement reasonable security measures to protect your data, including: {'\n'}

Secure data storage {'\n'}
Restricted access controls {'\n'}
Encryption where applicable {'\n'}

Despite these measures, no system is completely secure. We cannot guarantee absolute data security. {'\n'}

5. Data Sharing {'\n'}

Spenwise does not sell or rent your personal data. {'\n'}

We may share data only: {'\n'}

With trusted third-party services (such as cloud storage or analytics providers) strictly for app functionality {'\n'}
When required by law or legal obligations
To protect the rights, safety, or security of Spenwise and its users {'\n'}

6. Data Retention {'\n'}

We retain your information only for as long as necessary to: {'\n'}

Provide Spenwise services {'\n'}
Meet legal or regulatory requirements

You can delete your receipts or request account deletion at any time. {'\n'}  

7. Your Privacy Rights {'\n'}

You may have the right to: {'\n'}

Access your personal data {'\n'}
Correct or update your information {'\n'}
Delete your data {'\n'}
Withdraw consent for data processing {'\n'}

Requests can be made by contacting us using the details below. {'\n'}

8. Children’s Privacy {'\n'}

Spenwise is not intended for children under the age of 13. {'\n'}
We do not knowingly collect personal information from children. {'\n'}

9. Third-Party Services {'\n'}

Spenwise may use third-party services for: {'\n'}           

Cloud storage {'\n'}
Analytics {'\n'}
Authentication {'\n'}

These services operate under their own privacy policies, and we recommend reviewing them. {'\n'}

10. Changes to This Privacy Policy {'\n'}

We may update this Privacy Policy periodically. {'\n'}
Any changes will be posted within the App or on our official platform, with the updated date reflected above. {'\n'}

11. Contact Us {'\n'}

If you have any questions or concerns about this Privacy Policy, please contact us: {'\n'}

Email: [[your-email@example.com](mailto:your-email@example.com)] {'\n'} 
App Name: Spenwise {'\n'}

        
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7f8" },
  header: { flexDirection: "row", alignItems: "center", padding: 14 },
  back: { height: 40, width: 40, justifyContent: "center", alignItems: "center" },
  title: { flex: 1, textAlign: "center", fontWeight: "700", fontSize: 18 },
  content: { padding: 16 },
  paragraph: { marginBottom: 12, color: "#333", lineHeight: 20 },
});
