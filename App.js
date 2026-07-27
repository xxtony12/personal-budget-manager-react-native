import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [type, setType] = useState('expense');

  const addTransaction = () => {
    const numericAmount = Number.parseFloat(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      Alert.alert('Invalid amount', 'Enter an amount greater than zero.');
      return;
    }

    if (!category.trim() || !date.trim()) {
      Alert.alert(
        'Missing information',
        'Enter both a category and a date.'
      );
      return;
    }

    const newTransaction = {
      id: `${Date.now()}-${Math.random()}`,
      amount: numericAmount,
      category: category.trim(),
      date: date.trim(),
      type,
    };

    setTransactions((currentTransactions) => [
      newTransaction,
      ...currentTransactions,
    ]);

    setAmount('');
    setCategory('');
    setDate('');
    setType('expense');
  };

  const deleteTransaction = (id) => {
    setTransactions((currentTransactions) =>
      currentTransactions.filter((transaction) => transaction.id !== id)
    );
  };

  const totals = useMemo(() => {
    return transactions.reduce(
      (summary, transaction) => {
        if (transaction.type === 'income') {
          summary.income += transaction.amount;
        } else {
          summary.expenses += transaction.amount;
        }

        summary.balance = summary.income - summary.expenses;
        return summary;
      },
      {
        income: 0,
        expenses: 0,
        balance: 0,
      }
    );
  }, [transactions]);

  const formatCurrency = (value) => `$${value.toFixed(2)}`;

  const renderTransaction = ({ item }) => (
    <View style={styles.transactionCard}>
      <View style={styles.transactionDetails}>
        <Text style={styles.transactionCategory}>{item.category}</Text>
        <Text style={styles.transactionDate}>{item.date}</Text>
        <Text style={styles.transactionType}>
          {item.type === 'income' ? 'Income' : 'Expense'}
        </Text>
      </View>

      <View style={styles.transactionActions}>
        <Text
          style={[
            styles.transactionAmount,
            item.type === 'income'
              ? styles.incomeText
              : styles.expenseText,
          ]}
        >
          {item.type === 'income' ? '+' : '-'}
          {formatCurrency(item.amount)}
        </Text>

        <TouchableOpacity
          onPress={() => deleteTransaction(item.id)}
          style={styles.deleteButton}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${item.category} transaction`}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={renderTransaction}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <Text style={styles.header}>Personal Budget Manager</Text>
            <Text style={styles.subheader}>
              Track income and expenses in one place.
            </Text>

            <View style={styles.summaryContainer}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryLabel}>Income</Text>
                <Text style={styles.incomeText}>
                  {formatCurrency(totals.income)}
                </Text>
              </View>

              <View style={styles.summaryCard}>
                <Text style={styles.summaryLabel}>Expenses</Text>
                <Text style={styles.expenseText}>
                  {formatCurrency(totals.expenses)}
                </Text>
              </View>

              <View style={styles.summaryCard}>
                <Text style={styles.summaryLabel}>Balance</Text>
                <Text style={styles.summaryValue}>
                  {formatCurrency(totals.balance)}
                </Text>
              </View>
            </View>

            <TextInput
              placeholder="Amount"
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              style={styles.input}
            />

            <TextInput
              placeholder="Category"
              value={category}
              onChangeText={setCategory}
              style={styles.input}
            />

            <TextInput
              placeholder="Date (YYYY-MM-DD)"
              value={date}
              onChangeText={setDate}
              style={styles.input}
            />

            <View style={styles.typeSelector}>
              <TouchableOpacity
                onPress={() => setType('income')}
                style={[
                  styles.typeButton,
                  type === 'income' && styles.selectedTypeButton,
                ]}
              >
                <Text
                  style={[
                    styles.typeButtonText,
                    type === 'income' && styles.selectedTypeButtonText,
                  ]}
                >
                  Income
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setType('expense')}
                style={[
                  styles.typeButton,
                  type === 'expense' && styles.selectedTypeButton,
                ]}
              >
                <Text
                  style={[
                    styles.typeButtonText,
                    type === 'expense' && styles.selectedTypeButtonText,
                  ]}
                >
                  Expense
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={addTransaction}
              style={styles.addButton}
              accessibilityRole="button"
            >
              <Text style={styles.addButtonText}>Add Transaction</Text>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>Transactions</Text>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No transactions added yet.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7f5',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 10,
  },
  subheader: {
    fontSize: 15,
    marginTop: 4,
    marginBottom: 20,
  },
  summaryContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  summaryCard: {
    flex: 1,
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 10,
  },
  summaryLabel: {
    fontSize: 12,
    marginBottom: 6,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  incomeText: {
    fontSize: 16,
    fontWeight: '700',
  },
  expenseText: {
    fontSize: 16,
    fontWeight: '700',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d5d9d5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  typeButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#909890',
    borderRadius: 8,
    alignItems: 'center',
  },
  selectedTypeButton: {
    backgroundColor: '#263c2d',
  },
  typeButtonText: {
    fontWeight: '600',
  },
  selectedTypeButtonText: {
    color: 'white',
  },
  addButton: {
    backgroundColor: '#263c2d',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 26,
    marginBottom: 10,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    padding: 14,
    marginBottom: 10,
    borderRadius: 10,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionCategory: {
    fontSize: 16,
    fontWeight: '700',
  },
  transactionDate: {
    marginTop: 4,
  },
  transactionType: {
    marginTop: 4,
    fontSize: 12,
  },
  transactionActions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
  deleteButton: {
    marginTop: 10,
    paddingVertical: 5,
    paddingHorizontal: 8,
  },
  deleteButtonText: {
    fontSize: 12,
    textDecorationLine: 'underline',
  },
  emptyText: {
    textAlign: 'center',
    padding: 24,
  },
});
