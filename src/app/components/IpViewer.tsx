import { getIpApi } from '@/api/getIpApi';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Spinner } from './Spinner';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function IpViewer() {
  const [status, setStatus] = useState<Status>('idle');
  const [ip, setIp] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFetchIp = async () => {
    setStatus('loading');
    setErrorMessage(null);

    try {
      const fetchedIp = await getIpApi();
      setIp(fetchedIp);
      setStatus('success');
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Произошла неизвестная ошибка при запросе IP';
      setErrorMessage(message);
      setStatus('error');
    }
  };

  return (
    <View style={styles.card}>

      <View style={styles.resultBox}>
        <Text style={styles.title}>Мой IP</Text>
        {status === 'idle' && (
          <Text style={styles.placeholder}>
            Нажмите кнопку, чтобы узнать ваш IP
          </Text>
        )}

        {status === 'loading' && <Spinner />}

        {status === 'success' && ip && (
          <Text style={styles.ipText} selectable>
            {ip}
          </Text>
        )}

        {status === 'error' && (
          <Text style={styles.errorText}>{errorMessage}</Text>
        )}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          status === 'loading' && styles.buttonDisabled,
        ]}
        onPress={handleFetchIp}
        disabled={status === 'loading'}
      >
        <Text style={styles.buttonText}>
          {status === 'loading' ? 'Загрузка...' : 'Показать мой IP'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 350,
    borderRadius: 6,
    padding: 24,
    borderWidth: 2,
    borderColor: '#1c1f23',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f3f4f6',

    marginBottom: 14,

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  resultBox: {
    width: '100%',
    minHeight: 80,
    backgroundColor: '#1c1f23',
    borderRadius: 6,
    padding: 16,
    marginBottom: 14,

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  placeholder: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
  },
  ipText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#16a34a',
  },
  errorText: {
    fontSize: 22,
    color: '#dc2626',
    textAlign: 'center',
  },
  button: {
    width: '100%',
    backgroundColor: '#8a6a00',
    paddingVertical: 14,
    borderRadius: 6,

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonPressed: {
    backgroundColor: '#5e4800',
  },
  buttonDisabled: {
    backgroundColor: '#2b2101',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});