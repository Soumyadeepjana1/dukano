package com.dukano.app.data

/** Development preview data. Replace with repository-backed data when wired to Room. */
fun sampleHomeData(): HomeData {
    val branches = listOf(
        Branch(id = "saltlake", name = "Dukano Mart", area = "Salt Lake, Sector V"),
        Branch(id = "newtown", name = "Dukano Mart", area = "New Town, Action Area II"),
        Branch(id = "behala", name = "Dukano Mart", area = "Behala, Chowrasta"),
    )

    val metrics = listOf(
        BusinessMetric(
            id = "sales",
            label = "Today's Sales",
            amount = 48_250.0,
            trend = "+12.4% vs yesterday",
            positive = true,
            tone = MetricTone.Yellow,
            glyph = MetricGlyph.Sales,
        ),
        BusinessMetric(
            id = "profit",
            label = "Gross Profit",
            amount = 9_860.0,
            trend = "+6.8% this week",
            positive = true,
            tone = MetricTone.Green,
            glyph = MetricGlyph.Profit,
        ),
        BusinessMetric(
            id = "expenses",
            label = "Expenses",
            amount = 4_320.0,
            trend = "-3.2% vs yesterday",
            positive = true,
            tone = MetricTone.Orange,
            glyph = MetricGlyph.Expenses,
        ),
        BusinessMetric(
            id = "dues",
            label = "Customer Dues",
            amount = 18_400.0,
            trend = "12 customers pending",
            positive = false,
            tone = MetricTone.Red,
            glyph = MetricGlyph.Dues,
        ),
        BusinessMetric(
            id = "stock",
            label = "Total Stock Value",
            amount = 342_800.0,
            trend = "+₹12,400 this week",
            positive = true,
            tone = MetricTone.Teal,
            glyph = MetricGlyph.Stock,
        ),
    )

    val bestSellers = listOf(
        BestSeller(
            id = "bs-1",
            name = "Amul Taaza Milk 1L",
            sku = "MLK-AMUL-1L",
            unitsSold = 64,
            revenue = 4_480.0,
            tone = MetricTone.Teal,
        ),
        BestSeller(
            id = "bs-2",
            name = "Maggi 2-Min Noodles",
            sku = "FMC-MAGGI-70",
            unitsSold = 52,
            revenue = 2_600.0,
            tone = MetricTone.Orange,
        ),
        BestSeller(
            id = "bs-3",
            name = "Coca-Cola 750ml",
            sku = "BEV-COKE-750",
            unitsSold = 41,
            revenue = 1_640.0,
            tone = MetricTone.Red,
        ),
        BestSeller(
            id = "bs-4",
            name = "Lay's Classic Salted",
            sku = "SNK-LAYS-52",
            unitsSold = 38,
            revenue = 1_140.0,
            tone = MetricTone.Violet,
        ),
    )

    val lowStock = listOf(
        LowStockItem(
            id = "ls-1",
            name = "Tata Salt 1kg",
            sku = "GRC-TATA-1K",
            remaining = 6,
            reorderAt = 20,
        ),
        LowStockItem(
            id = "ls-2",
            name = "Fortune Sunflower Oil 1L",
            sku = "GRC-FORT-1L",
            remaining = 4,
            reorderAt = 15,
        ),
        LowStockItem(
            id = "ls-3",
            name = "Britannia Good Day",
            sku = "BSC-GOOD-200",
            remaining = 9,
            reorderAt = 24,
        ),
    )

    val upcomingPayments = listOf(
        UpcomingPayment(
            id = "up-1",
            title = "Amul Distributors",
            dueLabel = "Due tomorrow",
            amount = 12_500.0,
            overdue = false,
        ),
        UpcomingPayment(
            id = "up-2",
            title = "GST filing — Dec quarter",
            dueLabel = "Due 20 Dec",
            amount = 6_240.0,
            overdue = false,
        ),
        UpcomingPayment(
            id = "up-3",
            title = "Shop rent — Salt Lake",
            dueLabel = "Overdue by 1 day",
            amount = 18_000.0,
            overdue = true,
        ),
    )

    val recentTransactions = listOf(
        LedgerTransaction(
            id = "tx-1",
            title = "Sale · INV-2481",
            subtitle = "Cash payment · 6 items",
            amount = 1_240.0,
            kind = TransactionKind.Sale,
            timeLabel = "10:42 AM",
        ),
        LedgerTransaction(
            id = "tx-2",
            title = "Payment from Anjali Das",
            subtitle = "UPI · Against INV-2476",
            amount = 2_000.0,
            kind = TransactionKind.Payment,
            timeLabel = "9:55 AM",
        ),
        LedgerTransaction(
            id = "tx-3",
            title = "Electricity bill",
            subtitle = "Expense · CESC",
            amount = 1_850.0,
            kind = TransactionKind.Expense,
            timeLabel = "Yesterday",
        ),
        LedgerTransaction(
            id = "tx-4",
            title = "FMCG restock",
            subtitle = "Purchase · Metro Wholesale",
            amount = 8_200.0,
            kind = TransactionKind.Purchase,
            timeLabel = "Yesterday",
        ),
    )

    val alerts = listOf(
        DukanoAlert(
            id = "al-1",
            title = "3 products are running low",
            message = "Tata Salt, Fortune Oil and Good Day need a reorder.",
            timeLabel = "12 min ago",
            tone = MetricTone.Orange,
        ),
        DukanoAlert(
            id = "al-2",
            title = "UPI settlement received",
            message = "₹18,240 settled to your HDFC current account.",
            timeLabel = "1 hr ago",
            tone = MetricTone.Green,
        ),
        DukanoAlert(
            id = "al-3",
            title = "Evening rush predictions",
            message = "DUKANO AI expects 22% higher beverage sales after 6 PM.",
            timeLabel = "2 hrs ago",
            tone = MetricTone.Teal,
        ),
    )

    val searchIndex = listOf(
        SearchEntry("se-1", "Amul Taaza Milk 1L", "Product · 42 in stock", SearchKind.Product),
        SearchEntry("se-2", "Tata Salt 1kg", "Product · Low stock", SearchKind.Product),
        SearchEntry("se-3", "Anjali Das", "Customer · ₹2,000 due", SearchKind.Customer),
        SearchEntry("se-4", "Rahul Verma", "Customer · Loyalty 320 pts", SearchKind.Customer),
        SearchEntry("se-5", "Amul Distributors", "Supplier · Payment due tomorrow", SearchKind.Supplier),
        SearchEntry("se-6", "INV-2481", "Invoice · Paid in cash", SearchKind.Invoice),
    )

    return HomeData(
        profileName = "Rohan",
        profileInitials = "RS",
        branches = branches,
        selectedBranchId = branches.first().id,
        isOnline = true,
        metrics = metrics,
        bestSellers = bestSellers,
        lowStock = lowStock,
        upcomingPayments = upcomingPayments,
        recentTransactions = recentTransactions,
        alerts = alerts,
        searchIndex = searchIndex,
        weeklySales = listOf(18f, 24f, 21f, 30f, 27f, 36f, 48f),
        weeklyLabels = listOf("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"),
        weeklyTotal = 204_000.0,
        weeklyDelta = "+8.2% vs last week",
    )
}
