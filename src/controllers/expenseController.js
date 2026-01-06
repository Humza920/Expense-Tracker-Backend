const Expense = require("../models/Expense");
const xlsx = require("xlsx");

// Add Expense
exports.addExpense = async (req, res) => {
    try {
        const userId = req.user?._id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access. User not found in request.",
            });
        }

        const { icon, category, amount, date } = req.body;
        if (!icon || !category || !amount) {
            return res.status(400).json({ success: false, message: "Please fill all required fields" });
        }

        const expense = await Expense.create({
            userId,
            icon,
            category,
            amount,
            date
        });

        res.status(201).json({
            success: true,
            message: "Expense added successfully",
            expense,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

exports.getAllExpense = async (req, res) => {
    try {
        const userId = req.user?._id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const { month, year } = req.query;

        let filter = {
            userId: userId, // 🔒 sirf logged-in user ke expenses
        };

        if (month && year) {
            const startDate = new Date(year, month - 1, 1);
            const endDate = new Date(year, month, 0, 23, 59, 59);

            filter.date = {
                $gte: startDate,
                $lte: endDate,
            };
        }

        const expenses = await Expense.find(filter).sort({ date: -1 });

        res.status(200).json({
            success: true,
            data: expenses,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};




exports.deleteExpense = async (req, res) => {
    try {
        const deletedExpense = await Expense.findByIdAndDelete(req.params.id);
        res.json(deletedExpense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}






