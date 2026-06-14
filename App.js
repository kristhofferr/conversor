import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Platform,
} from 'react-native';

const THEMES = {
  temperatura: {
    primary: '#E53E3E',
    secondary: '#FC8181',
    accent: '#FEB2B2',
    background: '#FFF5F5',
    card: '#FED7D7',
    label: 'Temperatura',
    icon: '🌡️',
  },
  comprimento: {
    primary: '#2B6CB0',
    secondary: '#4299E1',
    accent: '#BEE3F8',
    background: '#EBF8FF',
    card: '#BEE3F8',
    label: 'Comprimento',
    icon: '📏',
  },
  peso: {
    primary: '#6B46C1',
    secondary: '#9F7AEA',
    accent: '#E9D8FD',
    background: '#FAF5FF',
    card: '#E9D8FD',
    label: 'Peso',
    icon: '⚖️',
  },
  moedas: {
    primary: '#276749',
    secondary: '#38A169',
    accent: '#C6F6D5',
    background: '#F0FFF4',
    card: '#C6F6D5',
    label: 'Moedas',
    icon: '💰',
  },
};

const UNITS = {
  temperatura: ['°C', '°F', 'K'],
  comprimento: ['km', 'm', 'milhas', 'pés', 'polegadas'],
  peso: ['kg', 'g', 'libras', 'onças'],
  moedas: ['BRL', 'USD', 'EUR'],
};

function convert(category, value, from, to) {
  const v = parseFloat(value);
  if (isNaN(v)) return '';

  if (category === 'temperatura') {
    let celsius;
    if (from === '°C') celsius = v;
    else if (from === '°F') celsius = (v - 32) / 1.8;
    else celsius = v - 273.15;

    if (to === '°C') return celsius.toFixed(2);
    if (to === '°F') return (celsius * 1.8 + 32).toFixed(2);
    return (celsius + 273.15).toFixed(2);
  }

  if (category === 'comprimento') {
    const toMeters = { km: 1000, m: 1, milhas: 1609.344, pés: 0.3048, polegadas: 0.0254 };
    const meters = v * toMeters[from];
    return (meters / toMeters[to]).toFixed(4);
  }

  if (category === 'peso') {
    const toKg = { kg: 1, g: 0.001, libras: 0.453592, onças: 0.0283495 };
    const kg = v * toKg[from];
    return (kg / toKg[to]).toFixed(4);
  }

  if (category === 'moedas') {
    const toBRL = { BRL: 1, USD: 5.72, EUR: 6.18 };
    const brl = v * toBRL[from];
    return (brl / toBRL[to]).toFixed(2);
  }

  return '';
}

export default function App() {
  const [category, setCategory] = useState('temperatura');
  const [input, setInput] = useState('');
  const [fromUnit, setFromUnit] = useState(UNITS.temperatura[0]);
  const [toUnit, setToUnit] = useState(UNITS.temperatura[1]);

  const theme = THEMES[category];
  const units = UNITS[category];
  const result = convert(category, input, fromUnit, toUnit);

  function selectCategory(cat) {
    setCategory(cat);
    setInput('');
    setFromUnit(UNITS[cat][0]);
    setToUnit(UNITS[cat][1]);
  }

  function swapUnits() {
    const prevFrom = fromUnit;
    setFromUnit(toUnit);
    setToUnit(prevFrom);
    if (result !== '') setInput(result);
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.primary }]}>
        <Text style={styles.headerIcon}>{theme.icon}</Text>
        <Text style={styles.headerTitle}>Conversor</Text>
        <Text style={styles.headerSub}>{theme.label}</Text>
      </View>

      {/* Category Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryRow}
      >
        {Object.keys(THEMES).map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryBtn,
              { borderColor: THEMES[cat].primary },
              category === cat && { backgroundColor: THEMES[cat].primary },
            ]}
            onPress={() => selectCategory(cat)}
          >
            <Text style={styles.categoryIcon}>{THEMES[cat].icon}</Text>
            <Text
              style={[
                styles.categoryLabel,
                { color: category === cat ? '#fff' : THEMES[cat].primary },
              ]}
            >
              {THEMES[cat].label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Converter Card */}
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        {/* From */}
        <Text style={[styles.fieldLabel, { color: theme.primary }]}>De</Text>
        <TextInput
          style={[styles.input, { borderColor: theme.secondary, color: theme.primary }]}
          keyboardType="numeric"
          placeholder="Digite o valor"
          placeholderTextColor={theme.secondary}
          value={input}
          onChangeText={setInput}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.unitScroll}>
          {units.map((u) => (
            <TouchableOpacity
              key={u}
              style={[
                styles.unitBtn,
                { borderColor: theme.secondary },
                fromUnit === u && { backgroundColor: theme.primary },
              ]}
              onPress={() => setFromUnit(u)}
            >
              <Text style={{ color: fromUnit === u ? '#fff' : theme.primary, fontWeight: '600' }}>
                {u}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Swap Button */}
        <TouchableOpacity
          style={[styles.swapBtn, { backgroundColor: theme.primary }]}
          onPress={swapUnits}
        >
          <Text style={styles.swapText}>⇅ Inverter</Text>
        </TouchableOpacity>

        {/* To */}
        <Text style={[styles.fieldLabel, { color: theme.primary }]}>Para</Text>
        <View style={[styles.resultBox, { backgroundColor: theme.accent }]}>
          <Text style={[styles.resultText, { color: theme.primary }]}>
            {result !== '' ? parseFloat(result).toLocaleString('pt-BR') : '—'}
          </Text>
          <Text style={[styles.resultUnit, { color: theme.secondary }]}>{toUnit}</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.unitScroll}>
          {units.map((u) => (
            <TouchableOpacity
              key={u}
              style={[
                styles.unitBtn,
                { borderColor: theme.secondary },
                toUnit === u && { backgroundColor: theme.primary },
              ]}
              onPress={() => setToUnit(u)}
            >
              <Text style={{ color: toUnit === u ? '#fff' : theme.primary, fontWeight: '600' }}>
                {u}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {category === 'moedas' && (
          <Text style={[styles.disclaimer, { color: theme.secondary }]}>
            * Cotações fixas para fins didáticos
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === 'android' ? 40 : 60,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 36,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSub: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  categoryScroll: {
    marginVertical: 16,
    maxHeight: 70,
  },
  categoryRow: {
    paddingHorizontal: 16,
    gap: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
  },
  categoryIcon: {
    fontSize: 16,
  },
  categoryLabel: {
    fontWeight: '700',
    fontSize: 13,
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 20,
    flex: 1,
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 14,
    fontSize: 20,
    fontWeight: '600',
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  unitScroll: {
    marginBottom: 8,
    maxHeight: 44,
  },
  unitBtn: {
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
  },
  swapBtn: {
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
    marginVertical: 14,
  },
  swapText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  resultBox: {
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 10,
  },
  resultText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  resultUnit: {
    fontSize: 16,
    fontWeight: '600',
  },
  disclaimer: {
    fontSize: 11,
    marginTop: 12,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
