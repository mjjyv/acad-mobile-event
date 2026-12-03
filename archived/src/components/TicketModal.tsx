import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { EventItem } from '../types';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';
import { PrimaryButton } from './PrimaryButton';

interface TicketModalProps {
  event: EventItem | null;
  visible: boolean;
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({ event, visible, onClose }) => {
  const insets = useSafeAreaInsets();
  const { buyTicket } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [tier, setTier] = useState<'Standard' | 'VIP'>('Standard');
  const [confirmed, setConfirmed] = useState(false);

  if (!event) return null;

  const unitPrice = tier === 'VIP' ? Math.round(event.price * 1.5) : event.price;
  const total = unitPrice * quantity;

  const handleClose = () => {
    setConfirmed(false);
    setQuantity(1);
    setTier('Standard');
    onClose();
  };

  const handleConfirm = () => {
    buyTicket(event.id, quantity);
    setConfirmed(true);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <View style={styles.backdrop}>
        <Pressable style={styles.dismiss} onPress={handleClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 22) }]}>
          <View style={styles.handle} />

          {confirmed ? (
            <View style={styles.successWrap}>
              <View style={styles.successCircle}>
                <Ionicons name="checkmark" size={38} color={COLORS.white} />
              </View>
              <Text style={styles.successTitle}>Ticket Confirmed!</Text>
              <Text style={styles.successSub}>
                {quantity}x {tier} Pass for {event.title}
              </Text>
              <Text style={styles.ticketCode}>PASS ID: #EH-{event.id.toUpperCase()}-941</Text>
              <PrimaryButton
                title="DONE"
                showArrow={false}
                onPress={handleClose}
                style={{ width: '100%', marginTop: 22 }}
              />
            </View>
          ) : (
            <>
              <Text style={styles.title}>Select Ticket</Text>
              <Text style={styles.eventName} numberOfLines={2}>
                {event.title}
              </Text>
              <Text style={styles.eventMeta}>
                {event.fullDate} • {event.venueName}
              </Text>

              <Text style={styles.label}>Ticket Tier</Text>
              <View style={styles.tierRow}>
                {(['Standard', 'VIP'] as const).map((t) => {
                  const active = tier === t;
                  const priceForTier =
                    t === 'VIP' ? Math.round(event.price * 1.5) : event.price;
                  return (
                    <TouchableOpacity
                      key={t}
                      activeOpacity={0.85}
                      onPress={() => setTier(t)}
                      style={[styles.tierCard, active && styles.tierCardActive]}
                    >
                      <Text style={[styles.tierTitle, active && styles.tierTitleActive]}>
                        {t}
                      </Text>
                      <Text style={[styles.tierPrice, active && styles.tierTitleActive]}>
                        ${priceForTier}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={styles.qtyRow}>
                <Text style={styles.label}>Quantity</Text>
                <View style={styles.qtyControls}>
                  <TouchableOpacity
                    onPress={() => setQuantity((q) => Math.max(1, q - 1))}
                    style={styles.qtyBtn}
                  >
                    <Ionicons name="remove" size={18} color={COLORS.primary} />
                  </TouchableOpacity>
                  <Text style={styles.qtyValue}>{quantity}</Text>
                  <TouchableOpacity
                    onPress={() => setQuantity((q) => Math.min(10, q + 1))}
                    style={styles.qtyBtn}
                  >
                    <Ionicons name="add" size={18} color={COLORS.primary} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total Amount</Text>
                <Text style={styles.totalValue}>${total}</Text>
              </View>

              <PrimaryButton title={`CONFIRM PAY $${total}`} onPress={handleConfirm} />
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.backdrop,
    justifyContent: 'flex-end',
  },
  dismiss: {
    flex: 1,
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  handle: {
    alignSelf: 'center',
    width: 30,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D8D8E0',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  eventName: {
    marginTop: 8,
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  eventMeta: {
    marginTop: 4,
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  tierRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  tierCard: {
    flex: 1,
    padding: 14,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  tierCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  tierTitle: {
    fontSize: 15,
    fontFamily: FONTS.semiBold,
    color: COLORS.textPrimary,
  },
  tierPrice: {
    marginTop: 4,
    fontSize: 18,
    fontFamily: FONTS.bold,
    color: COLORS.textSecondary,
  },
  tierTitleActive: {
    color: COLORS.primary,
  },
  qtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    fontSize: 18,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    minWidth: 20,
    textAlign: 'center',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
  },
  totalValue: {
    fontSize: 22,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  successWrap: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  successCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 22,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
  },
  successSub: {
    marginTop: 8,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  ticketCode: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primarySoft,
    color: COLORS.primary,
    fontSize: 13,
    fontFamily: FONTS.semiBold,
  },
});
