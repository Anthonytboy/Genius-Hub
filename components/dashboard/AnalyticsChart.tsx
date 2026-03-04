'use client'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import data from '@/data/analytics'

const AnalyticsChart = () => {
  return ( 
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Analytics For This Year</CardTitle>
        <CardDescription>Monthly analytics View data</CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart width={1000} height={300} data={data}> 
           <Line type='monotone' dataKey='uv' stroke='#8884d8'  />
           <CartesianGrid stroke='#ccc' />
              <XAxis dataKey='name' />
              <YAxis />
          </LineChart>
        </ResponsiveContainer>
        </div>
      </CardContent>
    </Card> 
   );
}
 
export default AnalyticsChart;