import { useState, useEffect } from 'react'

function Table() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetch('/data.json')
      .then(response => response.json())
      .then(data => setData(data))
      .catch(error => console.error('Error loading data:', error))
  }, [])

  return (
    <>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '16px'
      }}>
        <button style={{
          padding: '8px 16px',
          border: '1px solid black'
        }}>
          Add New
        </button>
        <input
          type="text"
          placeholder="Search..."
          style={{
            padding: '8px',
            border: '1px solid black'
          }}
        />
      </div>
      <table style={{
        borderCollapse: 'collapse',
        width: '100%'
      }}>
        <thead>
          <tr>
            <th style={{
              border: '1px solid black',
              padding: '8px',
              textAlign: 'left',
              fontWeight: 'bold'
            }}>ID</th>
            <th style={{
              border: '1px solid black',
              padding: '8px',
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Name</th>
            <th style={{
              border: '1px solid black',
              padding: '8px',
              textAlign: 'left',
              fontWeight: 'bold'
            }}>Description</th>
          </tr>
        </thead>
        <tbody>
          {data.map(item => (
            <tr key={item.id}>
              <td style={{
                border: '1px solid black',
                padding: '8px',
                textAlign: 'left'
              }}>{item.id}</td>
              <td style={{
                border: '1px solid black',
                padding: '8px',
                textAlign: 'left'
              }}>{item.name}</td>
              <td style={{
                border: '1px solid black',
                padding: '8px',
                textAlign: 'left'
              }}>{item.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '16px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span>Show</span>
          <select style={{
            padding: '4px',
            border: '1px solid black'
          }}>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <span>entries</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <button style={{
            padding: '4px 8px',
            border: '1px solid black'
          }}>
            Previous
          </button>
          <span>Page 1 of 3</span>
          <button style={{
            padding: '4px 8px',
            border: '1px solid black'
          }}>
            Next
          </button>
        </div>
      </div>
    </>
  )
}

export default Table