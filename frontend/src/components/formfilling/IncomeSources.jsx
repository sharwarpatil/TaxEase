import React from 'react';
import { DollarSign, Percent, TrendingUp } from 'lucide-react';

const IncomeSources = ({ onUploadForm16 }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Salary Income Card */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #E5E7EB',
        display: 'flex',
        alignItems: 'start',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
          <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: '#DBEAFE',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <DollarSign size={24} color="#3B82F6" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#314259', marginBottom: '8px' }}>
              Salary Income
            </h3>
            <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
              Add details manually or Upload Form 16 to auto-fill your salary details. You can add salary income from multiple jobs as well.
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
          <button 
            onClick={onUploadForm16}
            style={{
            padding: '10px 20px',
            border: '2px solid #4A90E2',
            backgroundColor: 'white',
            color: '#4A90E2',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#4A90E2';
            e.currentTarget.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'white';
            e.currentTarget.style.color = '#4A90E2';
          }}
          >
            Upload Form 16
          </button>
        </div>
      </div>

      {/* Interest Income Card */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #E5E7EB',
        display: 'flex',
        alignItems: 'start',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
          <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: '#DBEAFE',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Percent size={24} color="#3B82F6" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#314259', marginBottom: '8px' }}>
              Interest Income
            </h3>
            <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
              Interest earned from Savings Bank, FDs, Post Office Deposits, P2P, Bonds etc.
            </p>
          </div>
        </div>
        <button style={{
          padding: '10px 20px',
          border: '2px solid #4A90E2',
          backgroundColor: 'white',
          color: '#4A90E2',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '600',
          transition: 'all 0.3s ease',
          whiteSpace: 'nowrap'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#4A90E2';
          e.currentTarget.style.color = 'white';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'white';
          e.currentTarget.style.color = '#4A90E2';
        }}
        >
          Add Details
        </button>
      </div>

      {/* Stocks/Mutual Funds Card */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #E5E7EB',
        display: 'flex',
        alignItems: 'start',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
          <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: '#D1FAE5',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <TrendingUp size={24} color="#10B981" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#314259', marginBottom: '8px' }}>
              Gains from Stocks, Mutual Funds, FnO & Others
            </h3>
            <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
              Easy auto-processing of your Gains from selling of Stocks, Mutual Funds, US Stocks, Land, Bonds, RSUs, Jewellery and more.
            </p>
          </div>
        </div>
        <button style={{
          padding: '10px 20px',
          border: '2px solid #4A90E2',
          backgroundColor: 'white',
          color: '#4A90E2',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: '600',
          transition: 'all 0.3s ease',
          whiteSpace: 'nowrap'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#4A90E2';
          e.currentTarget.style.color = 'white';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'white';
          e.currentTarget.style.color = '#4A90E2';
        }}
        >
          Add Details
        </button>
      </div>

      {/* Next Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
        <button style={{
          padding: '12px 32px',
          backgroundColor: '#4A90E2',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '15px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#3B82F6';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(74, 144, 226, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#4A90E2';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
        >
          Go to next
        </button>
      </div>
    </div>
  );
};

export default IncomeSources;