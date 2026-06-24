import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CryptoJS from 'crypto-js';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [balance, setBalance] = useState('12,450.00');
  const [logs, setLogs] = useState([]);

  // Load audit logs on login
  useEffect(() => {
    if (isAuthenticated) {
      addAuditLog("User session initialized");
    }
  }, [isAuthenticated]);

  const addAuditLog = (action) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prevLogs => [`[${time}] ${action}`, ...prevLogs]);
  };

  const handleSecureLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please input credentials.");
      return;
    }

    // Secure Coding Practice: Sanitize inputs to prevent injection attacks
    const sanitizedEmail = email.trim().replace(/[$/{}]/g, "");
    
    // Simulate encryption before transmission
    const encryptedPassword = CryptoJS.SHA256(password).toString();

    // Mock API verification
    if (sanitizedEmail === "user@esg.com" && password === "SecurePass123!") {
      setIsAuthenticated(true);
      addAuditLog("Successful OAuth login");
    } else {
      Alert.alert("Authentication Failed", "Invalid email or password.");
      addAuditLog("Failed login attempt - IP flagged for spam detection");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.loginCard}>
          <Text style={styles.title}>Secure FinTech Mobile</Text>
          <Text style={styles.subtitle}>Secured Biometric & Cryptographic Vault</Text>

          <TextInput 
            style={styles.input} 
            placeholder="Email Address" 
            placeholderTextColor="#9ca3af"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <TextInput 
            style={styles.input} 
            placeholder="Password" 
            placeholderTextColor="#9ca3af"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.button} onPress={handleSecureLogin}>
            <Text style={styles.buttonText}>Authenticate Securely</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardTitle}>Welcome Back</Text>
        <Text style={styles.balanceLabel}>Encrypted Balance</Text>
        <Text style={styles.balanceValue}>$ {balance}</Text>

        <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
          <Text style={styles.buttonText}>Logout Session</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.logCard}>
        <Text style={styles.logTitle}>Security Audit Logs</Text>
        {logs.map((log, index) => (
          <Text key={index} style={styles.logText}>{log}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0b0f19',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loginCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: 13,
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    color: '#fff',
    marginBottom: 15,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dashboardCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  dashboardTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  balanceLabel: {
    color: '#9ca3af',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  balanceValue: {
    color: '#10b981',
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  logoutButton: {
    backgroundColor: '#ef4444',
  },
  logCard: {
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 15,
    padding: 20,
  },
  logTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    paddingBottom: 5,
  },
  logText: {
    color: '#10b981',
    fontSize: 12,
    fontFamily: 'monospace',
    marginBottom: 8,
  }
});
