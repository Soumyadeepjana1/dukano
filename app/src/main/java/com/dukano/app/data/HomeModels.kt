package com.dukano.app.data

enum class MetricTone { Yellow, Green, Orange, Red, Teal, Violet }

enum class MetricGlyph { Sales, Profit, Expenses, Dues, Stock }

data class Branch(
    val id: String,
    val name: String,
    val area: String,
)

data class BusinessMetric(
    val id: String,
    val label: String,
    val amount: Double,
    val trend: String,
    val positive: Boolean,
    val tone: MetricTone,
    val glyph: MetricGlyph,
)

data class BestSeller(
    val id: String,
    val name: String,
    val sku: String,
    val unitsSold: Int,
    val revenue: Double,
    val tone: MetricTone,
)

data class LowStockItem(
    val id: String,
    val name: String,
    val sku: String,
    val remaining: Int,
    val reorderAt: Int,
)

data class UpcomingPayment(
    val id: String,
    val title: String,
    val dueLabel: String,
    val amount: Double,
    val overdue: Boolean,
)

enum class TransactionKind { Sale, Payment, Expense, Purchase }

data class LedgerTransaction(
    val id: String,
    val title: String,
    val subtitle: String,
    val amount: Double,
    val kind: TransactionKind,
    val timeLabel: String,
)

data class DukanoAlert(
    val id: String,
    val title: String,
    val message: String,
    val timeLabel: String,
    val tone: MetricTone,
)

enum class SearchKind { Product, Customer, Supplier, Invoice }

data class SearchEntry(
    val id: String,
    val title: String,
    val subtitle: String,
    val kind: SearchKind,
)

data class HomeData(
    val profileName: String,
    val profileInitials: String,
    val branches: List<Branch>,
    val selectedBranchId: String,
    val isOnline: Boolean,
    val metrics: List<BusinessMetric>,
    val bestSellers: List<BestSeller>,
    val lowStock: List<LowStockItem>,
    val upcomingPayments: List<UpcomingPayment>,
    val recentTransactions: List<LedgerTransaction>,
    val alerts: List<DukanoAlert>,
    val searchIndex: List<SearchEntry>,
    val weeklySales: List<Float>,
    val weeklyLabels: List<String>,
    val weeklyTotal: Double,
    val weeklyDelta: String,
)
