import { NextResponse } from 'next/server';

export async function GET() {
  const loans = [
    {
        titleKey: 'loanType_personal',
        providerKey: 'provider_sbi',
        interestRate: '10.5%',
        maxAmount: '₹5,00,000',
        tenure: '5 years',
        eligibility: 'Salaried, Age > 21',
        documents: 'PAN, Aadhaar, Salary Slips',
        applicationUrl: 'https://www.sbi.co.in/web/personal-banking/loans/personal-loans',
        image: '', 
        hint: 'SBI Personal Loan',
        locationKey: 'location_india',
    },
    {
        titleKey: 'loanType_home',
        providerKey: 'provider_hdfc',
        interestRate: '8.75%',
        maxAmount: '₹50,00,000',
        tenure: '20 years',
        eligibility: 'Salaried or Self-employed',
        documents: 'PAN, Aadhaar, Property Documents',
        applicationUrl: 'https://www.hdfcbank.com/personal/borrow/popular-loans/home-loan',
        image: '',
        hint: 'HDFC Home Loan',
        locationKey: 'location_india',
    },
    {
        titleKey: 'loanType_vehicle',
        providerKey: 'provider_icici',
        interestRate: '9.25%',
        maxAmount: '₹20,00,000',
        tenure: '7 years',
        eligibility: 'Varies by vehicle',
        documents: 'PAN, Aadhaar, Quotation',
        applicationUrl: 'https://www.icicibank.com/personal-banking/loans/car-loan',
        image: '',
        hint: 'ICICI Car Loan',
        locationKey: 'location_india',
    },
    {
        titleKey: 'loanType_personal',
        providerKey: 'provider_axis',
        interestRate: '11.0%',
        maxAmount: '₹15,00,000',
        tenure: '5 years',
        eligibility: 'Min. income 15k/month',
        documents: 'PAN, Aadhaar, Bank Statement',
        applicationUrl: 'https://www.axisbank.com/retail/loans/personal-loan',
        image: '',
        hint: 'Axis Personal Loan',
        locationKey: 'location_india',
    }
  ];

  return NextResponse.json({ loans });
}
