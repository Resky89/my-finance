import React from 'react';
import Card from '../../components/ui/Card';
import { transactions } from '../../data/transactions';
import formatCurrency from '../../utils/formatCurrency';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, Area, AreaChart
} from 'recharts';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';

const DashboardPage = () => {
  const { theme } = useTheme();
  // Menghitung total pendapatan dan pengeluaran
  const totalIncome = transactions
    .filter(transaction => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpense = transactions
    .filter(transaction => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const balance = totalIncome - totalExpense;

  // Mendapatkan transaksi terbaru (5 teratas)
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Menghitung pengeluaran per kategori
  const expensesByCategory = transactions
    .filter(transaction => transaction.type === 'expense')
    .reduce((categories, transaction) => {
      const { category, amount } = transaction;
      if (!categories[category]) {
        categories[category] = 0;
      }
      categories[category] += amount;
      return categories;
    }, {});

  // Mengubah data kategori untuk Recharts
  const pieChartData = Object.entries(expensesByCategory).map(([name, value]) => ({
    name,
    value
  }));

  // Warna untuk pie chart - palette yang lebih menarik
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  // Fungsi untuk mendapatkan 6 bulan terakhir
  const getLastSixMonths = () => {
    const months = [];
    const today = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const month = new Date(today.getFullYear(), today.getMonth() - i, 1);
      months.push(month);
    }
    
    return months;
  };
  
  const lastSixMonths = getLastSixMonths();
  const MONTH_LABELS = lastSixMonths.map(date =>
    date.toLocaleString('default', { month: 'short' })
  );
  
  // Fungsi untuk mendapatkan data bulanan
  const GET_MONTHLY_DATA = (type) => {
    return lastSixMonths.map(month => {
      const startOfMonth = new Date(month.getFullYear(), month.getMonth(), 1);
      const endOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0);
      
      return transactions
        .filter(t => t.type === type && 
                new Date(t.date) >= startOfMonth && 
                new Date(t.date) <= endOfMonth)
        .reduce((sum, t) => sum + t.amount, 0);
    });
  };
  
  // Data dummy untuk line chart dan area chart
  const areaChartData = [
    { name: 'Jan', income: 5000000, expense: 3000000, balance: 2000000 },
    { name: 'Feb', income: 7000000, expense: 4000000, balance: 3000000 },
    { name: 'Mar', income: 6500000, expense: 3800000, balance: 2700000 },
    { name: 'Apr', income: 8200000, expense: 4500000, balance: 3700000 },
    { name: 'Mei', income: 9000000, expense: 5200000, balance: 3800000 },
    { name: 'Jun', income: 10500000, expense: 6000000, balance: 4500000 },
  ];
  
  // Data dummy untuk line chart
  const INCOME_DATA = [5000000, 7000000, 6500000, 8200000, 9000000, 10500000];
  const EXPENSE_DATA = [3000000, 4000000, 3800000, 4500000, 5200000, 6000000];

  return (
    <motion.div 
      className="p-4 sm:p-6 dark:bg-gray-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1 
        className="text-2xl font-bold mb-6 dark:text-gray-100"
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Dashboard
      </motion.h1>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8">
        {[
          { className: "bg-blue-50 dark:bg-blue-900", icon: "fas fa-wallet", iconBg: "bg-blue-500", title: "Total Saldo", value: balance, textColor: balance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400' },
          { className: "bg-green-50 dark:bg-green-900", icon: "fas fa-arrow-down", iconBg: "bg-green-500", title: "Total Pendapatan", value: totalIncome, textColor: 'text-green-600 dark:text-green-400' },
          { className: "bg-red-50 dark:bg-red-900", icon: "fas fa-arrow-up", iconBg: "bg-red-500", title: "Total Pengeluaran", value: totalExpense, textColor: 'text-red-600 dark:text-red-400' }
        ].map((card, index) => (
          <motion.div
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className={card.className}>
              <div className="flex flex-col sm:flex-row items-center sm:items-start">
                <div className={`p-3 rounded-full ${card.iconBg} text-white mb-3 sm:mb-0 sm:mr-4`}>
                  <i className={`${card.icon} text-xl`}></i>
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">{card.title}</h3>
                  <p className={`text-xl sm:text-2xl font-bold ${card.textColor}`}>
                    {formatCurrency(card.value)}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
      
      {/* Area Chart for Transaction Trends */}
      <motion.div 
        className="mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card title="Tren Transaksi 6 Bulan Terakhir">
          <div className="h-60 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={areaChartData}
                margin={{ top: 10, right: 5, left: -15, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke={theme === 'dark' ? '#9CA3AF' : undefined} />
                <YAxis 
                  tickFormatter={(value) => formatCurrency(value).replace('Rp', '')}
                  stroke={theme === 'dark' ? '#9CA3AF' : undefined}
                />
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#4B5563' : undefined} />
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  labelFormatter={(label) => `Bulan: ${label}`}
                  contentStyle={theme === 'dark' ? { backgroundColor: '#1F2937', borderColor: '#374151', color: '#F9FAFB' } : undefined}
                />
                <Legend wrapperStyle={theme === 'dark' ? { color: '#F9FAFB' } : undefined} />
                <Area 
                  type="monotone" 
                  dataKey="income" 
                  name="Pendapatan"
                  stroke="#10B981" 
                  fillOpacity={1} 
                  fill="url(#colorIncome)" 
                  activeDot={{ r: 8 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="expense" 
                  name="Pengeluaran"
                  stroke="#EF4444" 
                  fillOpacity={1} 
                  fill="url(#colorExpense)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </motion.div>
      
      {/* Recent Transactions and Expense by Category */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card title="Transaksi Terbaru">
            <div className="divide-y dark:divide-gray-700">
              {recentTransactions.map((transaction, index) => (
                <motion.div 
                  key={transaction.id} 
                  className="py-3 flex justify-between items-center"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + (index * 0.1) }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div>
                    <p className="font-medium dark:text-gray-200">{transaction.description}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{new Date(transaction.date).toLocaleDateString()}</p>
                  </div>
                  <span className={`font-medium ${
                    transaction.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card title="Pengeluaran per Kategori">
            <div className="mb-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieChartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      nameKey="name"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {pieChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => formatCurrency(value)} 
                      contentStyle={theme === 'dark' ? { backgroundColor: '#1F2937', borderColor: '#374151', color: '#F9FAFB' } : undefined}
                    />
                    <Legend wrapperStyle={theme === 'dark' ? { color: '#F9FAFB' } : undefined} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="space-y-4">
              {Object.entries(expensesByCategory).map(([category, amount], index) => (
                <motion.div 
                  key={category} 
                  className="flex justify-between items-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + (index * 0.1) }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <span className="capitalize dark:text-gray-200">{category}</span>
                  </div>
                  <span className="font-medium dark:text-gray-200">{formatCurrency(amount)}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;