export const calculateMockTax = (currentFormData) => {
    const { income, deductions } = currentFormData;
    
    const gross_salary = income.grossSalary + income.allowances + income.perquisites + income.profitsInLieu;
    const standard_deduction = 50000;
    const income_from_salary = gross_salary - standard_deduction;
    const gross_total_income = income_from_salary + income.otherIncome;

    const ded_80c = Math.min(deductions.section80C, 150000);
    const ded_80d = deductions.section80D;
    const ded_80g = deductions.section80G;
    const ded_80tta = Math.min(deductions.section80TTA, 10000);
    const total_deductions = ded_80c + ded_80d + ded_80g + ded_80tta;

    const taxable_income = Math.max(0, gross_total_income - total_deductions);

    let income_tax = 0;
    if (taxable_income > 1000000) {
        income_tax = 112500 + (taxable_income - 1000000) * 0.30;
    } else if (taxable_income > 500000) {
        income_tax = 12500 + (taxable_income - 500000) * 0.20;
    } else if (taxable_income > 250000) {
        income_tax = (taxable_income - 250000) * 0.05;
    }
    
    if (taxable_income <= 500000) income_tax = 0;
        
    const surcharge = 0;
    const cess = income_tax * 0.04;
    const total_tax = income_tax + surcharge + cess;
    const tds = gross_salary * 0.10;
    const net_tax_payable = total_tax - tds;

    return {
        total_income: gross_total_income, 
        total_deductions: total_deductions,
        taxable_income: taxable_income, 
        income_tax: income_tax, 
        surcharge: surcharge,
        cess: cess, 
        total_tax: total_tax, 
        tds: tds, 
        net_tax_payable: net_tax_payable
    };
};

export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { 
        style: 'currency', 
        currency: 'INR', 
        minimumFractionDigits: 0 
    }).format(amount);
};