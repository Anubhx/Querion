/** Made-up data for the sample schema of customers and orders. */
export const SAMPLES = [
  {
    question: 'Who are the top customers by total spending?',
    sql: 'SELECT c.name, SUM(o.amount) AS total\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.name\nORDER BY total DESC\nLIMIT 4',
    columns: ['name', 'total'],
    rows: [['Asha Rao', 8420], ['Ben Ortiz', 6975], ['Chen Wei', 5310], ['Dana Cole', 4180]] as [string, number][],
  },
  {
    question: 'How much did each city order?',
    sql: 'SELECT c.city, SUM(o.amount) AS total\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.city\nORDER BY total DESC\nLIMIT 100',
    columns: ['city', 'total'],
    rows: [['Pune', 12640], ['Austin', 9310], ['Leeds', 7045], ['Osaka', 4890]] as [string, number][],
  },
  {
    question: 'How many orders came in each month?',
    sql: "SELECT to_char(created_at, 'Mon') AS month, COUNT(*) AS orders\nFROM orders\nGROUP BY month, date_trunc('month', created_at)\nORDER BY date_trunc('month', created_at)\nLIMIT 100",
    columns: ['month', 'orders'],
    rows: [['Jan', 92], ['Feb', 108], ['Mar', 131], ['Apr', 117]] as [string, number][],
  },
];
