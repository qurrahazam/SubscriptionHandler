import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Modal } from '../ui/Modal';

interface AmountModalProps {
  visible: boolean;
  onClose: () => void;
  amount: string;
  onAmountChange: (amount: string) => void;
}

export function AmountModal({
  visible,
  onClose,
  amount,
  onAmountChange,
}: AmountModalProps) {
  const handleNumberPress = (num: number | string) => {
    if (amount === '0') {
      onAmountChange(num.toString());
    } else {
      onAmountChange(amount + num);
    }
  };

  const handleBackspace = () => {
    onAmountChange(amount.length > 1 ? amount.slice(0, -1) : '0');
  };

  const handleDecimal = () => {
    if (!amount.includes('.')) {
      onAmountChange(amount + '.');
    }
  };

  return (
    <Modal visible={visible} title="Amount" onClose={onClose}>
      <View style={styles.amountDisplay}>
        <Text style={styles.dollarSign}>$</Text>
        <Text style={styles.amountText}>{amount}</Text>
      </View>
      
      <View style={styles.numpad}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
          <TouchableOpacity
            key={num}
            style={styles.numpadButton}
            onPress={() => handleNumberPress(num)}
          >
            <Text style={styles.numpadButtonText}>{num}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.numpadButton} onPress={handleDecimal}>
          <Text style={styles.numpadButtonText}>.</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.numpadButton}
          onPress={() => handleNumberPress(0)}
        >
          <Text style={styles.numpadButtonText}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.numpadButton} onPress={handleBackspace}>
          <Text style={styles.numpadButtonText}>⌫</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  amountDisplay: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 32,
  },
  dollarSign: {
    fontSize: 32,
    marginRight: 8,
  },
  amountText: {
    fontSize: 48,
    fontWeight: '300',
  },
  numpad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  numpadButton: {
    width: '31%',
    aspectRatio: 1.5,
    margin: '1%',
    backgroundColor: Colors.background.secondary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numpadButtonText: {
    fontSize: 28,
    fontWeight: '300',
  },
});