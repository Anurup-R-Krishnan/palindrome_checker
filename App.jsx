import React, { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [mode, setMode] = useState('number'); // 'number' or 'string'

  const checkPalindrome = (value, type) => {
    if (type === 'number') {
      const num = parseInt(value);
      if (isNaN(num)) return null;
      
      const numStr = Math.abs(num).toString();
      const reversed = numStr.split('').reverse().join('');
      const isPalin = numStr === reversed;
      
      return {
        isPalindrome: isPalin,
        original: numStr,
        reversed: reversed,
        digits: numStr.split(''),
        steps: numStr.split('').map((d, i) => ({
          original: d,
          reversed: reversed[i],
          match: d === reversed[i]
        }))
      };
    } else {
      // String mode - ignore spaces and case
      const cleaned = value.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (cleaned.length === 0) return null;
      
      const reversed = cleaned.split('').reverse().join('');
      const isPalin = cleaned === reversed;
      
      return {
        isPalindrome: isPalin,
        original: value,
        cleaned: cleaned,
        reversed: reversed,
        chars: cleaned.split(''),
        steps: cleaned.split('').map((c, i) => ({
          original: c,
          reversed: reversed[i],
          match: c === reversed[i]
        }))
      };
    }
  };

  const handleCheck = () => {
    if (!input.trim()) {
      setResult(null);
      setAnalysis(null);
      return;
    }
    
    const palindromeResult = checkPalindrome(input, mode);
    if (palindromeResult) {
      setResult(palindromeResult.isPalindrome);
      setAnalysis(palindromeResult);
    } else {
      setResult(null);
      setAnalysis(null);
    }
  };

  const getExamples = () => {
    if (mode === 'number') {
      return [
        { value: '121', desc: 'Simple 3-digit' },
        { value: '12321', desc: 'Symmetric' },
        { value: '1001', desc: 'With zeros' },
        { value: '9009', desc: '4-digit' },
        { value: '123454321', desc: 'Large palindrome' }
      ];
    } else {
      return [
        { value: 'racecar', desc: 'Classic word' },
        { value: 'A man a plan a canal Panama', desc: 'Famous phrase' },
        { value: 'Was it a car or a cat I saw', desc: 'Sentence' },
        { value: 'Madam', desc: 'Simple word' },
        { value: 'Never odd or even', desc: 'Word play' }
      ];
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '800px',
        width: '100%'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#f5576c',
          marginBottom: '10px',
          fontSize: '36px'
        }}>
          🔄 Palindrome Checker
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '30px',
          fontSize: '14px'
        }}>
          Check if a number or string reads the same forwards and backwards
        </p>

        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '25px',
          justifyContent: 'center'
        }}>
          <button
            onClick={() => {
              setMode('number');
              setInput('');
              setResult(null);
              setAnalysis(null);
            }}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: 'bold',
              color: mode === 'number' ? 'white' : '#f5576c',
              background: mode === 'number' ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : 'white',
              border: `2px solid ${mode === 'number' ? 'transparent' : '#f5576c'}`,
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
          >
            Number Mode
          </button>
          <button
            onClick={() => {
              setMode('string');
              setInput('');
              setResult(null);
              setAnalysis(null);
            }}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: 'bold',
              color: mode === 'string' ? 'white' : '#f5576c',
              background: mode === 'string' ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : 'white',
              border: `2px solid ${mode === 'string' ? 'transparent' : '#f5576c'}`,
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
          >
            String Mode
          </button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '10px',
            color: '#333',
            fontWeight: 'bold'
          }}>
            Enter a {mode}:
          </label>
          <input
            type={mode === 'number' ? 'number' : 'text'}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              handleCheck();
            }}
            onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
            placeholder={mode === 'number' ? 'Enter a number (e.g., 12321)' : 'Enter a word or phrase'}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '16px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        {result !== null && analysis && (
          <>
            <div style={{
              padding: '25px',
              background: result 
                ? 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
                : 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
              borderRadius: '12px',
              textAlign: 'center',
              color: 'white',
              marginBottom: '20px'
            }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>
                {mode === 'number' ? analysis.original : `"${analysis.original}"`}
              </div>
              <div style={{ fontSize: '22px' }}>
                {result ? '✓ IS A PALINDROME!' : '✗ NOT A PALINDROME'}
              </div>
            </div>

            <div style={{
              padding: '25px',
              background: '#f8f9fa',
              borderRadius: '12px',
              marginBottom: '20px'
            }}>
              <h3 style={{ marginTop: 0, color: '#333', marginBottom: '20px' }}>
                Visual Comparison:
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto 1fr',
                gap: '20px',
                alignItems: 'center',
                marginBottom: '20px'
              }}>
                <div>
                  <div style={{
                    fontSize: '14px',
                    color: '#666',
                    marginBottom: '10px',
                    textAlign: 'center',
                    fontWeight: 'bold'
                  }}>
                    Original
                  </div>
                  <div style={{
                    display: 'flex',
                    gap: '5px',
                    justifyContent: 'center',
                    flexWrap: 'wrap'
                  }}>
                    {(mode === 'number' ? analysis.digits : analysis.chars).map((char, index) => (
                      <div
                        key={index}
                        style={{
                          width: '40px',
                          height: '40px',
                          background: '#f093fb',
                          color: 'white',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '18px',
                          fontWeight: 'bold'
                        }}
                      >
                        {char}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{
                  fontSize: '30px',
                  color: '#f5576c',
                  fontWeight: 'bold'
                }}>
                  ⟷
                </div>

                <div>
                  <div style={{
                    fontSize: '14px',
                    color: '#666',
                    marginBottom: '10px',
                    textAlign: 'center',
                    fontWeight: 'bold'
                  }}>
                    Reversed
                  </div>
                  <div style={{
                    display: 'flex',
                    gap: '5px',
                    justifyContent: 'center',
                    flexWrap: 'wrap'
                  }}>
                    {analysis.reversed.split('').map((char, index) => (
                      <div
                        key={index}
                        style={{
                          width: '40px',
                          height: '40px',
                          background: '#f5576c',
                          color: 'white',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '18px',
                          fontWeight: 'bold'
                        }}
                      >
                        {char}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{
                background: 'white',
                padding: '20px',
                borderRadius: '10px'
              }}>
                <h4 style={{ marginTop: 0, color: '#333' }}>Position by Position:</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {analysis.steps.map((step, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 15px',
                        background: step.match ? '#d3f9d8' : '#ffe3e3',
                        borderRadius: '6px',
                        fontSize: '16px'
                      }}
                    >
                      <span style={{ fontWeight: 'bold', color: '#333' }}>
                        Position {index + 1}:
                      </span>
                      <span style={{ color: '#555' }}>
                        {step.original} {step.match ? '=' : '≠'} {step.reversed}
                      </span>
                      <span style={{ fontSize: '18px' }}>
                        {step.match ? '✓' : '✗'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {mode === 'string' && analysis.original !== analysis.cleaned && (
                <div style={{
                  marginTop: '15px',
                  padding: '15px',
                  background: '#fff3e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  color: '#555'
                }}>
                  <strong>Note:</strong> Spaces, punctuation, and case are ignored.
                  <br />
                  Cleaned: "{analysis.cleaned}"
                </div>
              )}
            </div>
          </>
        )}

        <div style={{
          padding: '20px',
          background: '#fff3e0',
          borderRadius: '12px',
          marginBottom: '15px'
        }}>
          <h3 style={{ marginTop: 0, color: '#333' }}>What is a Palindrome?</h3>
          <p style={{ margin: '10px 0', color: '#555', lineHeight: '1.6' }}>
            A palindrome is a {mode} that reads the same forwards and backwards.
            {mode === 'string' && ' Spaces, punctuation, and capitalization are typically ignored.'}
          </p>
        </div>

        <div style={{
          padding: '20px',
          background: '#e3f2fd',
          borderRadius: '12px'
        }}>
          <h3 style={{ marginTop: 0, color: '#333', marginBottom: '15px' }}>
            Try These Examples:
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '10px'
          }}>
            {getExamples().map((example, index) => (
              <div
                key={index}
                onClick={() => setInput(example.value)}
                style={{
                  padding: '12px',
                  background: 'white',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                <div style={{ 
                  fontSize: '16px', 
                  fontWeight: 'bold', 
                  color: '#f5576c',
                  marginBottom: '5px',
                  wordBreak: 'break-word'
                }}>
                  {example.value}
                </div>
                <div style={{ fontSize: '12px', color: '#666' }}>
                  {example.desc}
                </div>
              </div>
            ))}
          </div>
          <p style={{ 
            marginTop: '15px', 
            marginBottom: 0, 
            fontSize: '13px', 
            color: '#666',
            textAlign: 'center',
            fontStyle: 'italic'
          }}>
            Click any example to try it!
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;