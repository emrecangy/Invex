// Script to add stock column to device_catalog table
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function addStockColumn() {
  console.log('Adding stock column to device_catalog table...\n');
  
  try {
    // First, let's check the current table structure
    console.log('Current device_catalog records:');
    const { data: currentDevices, error: fetchError } = await supabase
      .from('device_catalog')
      .select('id, manufacturer, model')
      .limit(5);
    
    if (fetchError) {
      console.error('Error fetching current devices:', fetchError);
      return;
    }
    
    currentDevices.forEach(device => {
      console.log(`  - ${device.manufacturer} ${device.model}`);
    });
    
    // Try to add stock column using a direct update with default value
    console.log('\nAttempting to add stock column...');
    
    // Since we can't alter table structure directly, let's try updating existing records
    // This will fail if column doesn't exist, confirming we need to add it
    
    // Let's try to update the first device with stock
    if (currentDevices.length > 0) {
      const { error: updateError } = await supabase
        .from('device_catalog')
        .update({ stock: 10 })
        .eq('id', currentDevices[0].id);
      
      if (updateError) {
        console.log('Column does not exist, need to add it manually in Supabase dashboard');
        console.log('Error:', updateError.message);
        
        console.log('\nTo add the stock column:');
        console.log('1. Go to your Supabase dashboard');
        console.log('2. Navigate to the Table Editor');
        console.log('3. Open the device_catalog table');
        console.log('4. Add a new column named "stock" with type "int4" and default value 0');
        console.log('5. Or run this SQL in the SQL Editor:');
        console.log('   ALTER TABLE device_catalog ADD COLUMN stock INTEGER DEFAULT 0;');
        
        return;
      }
      
      console.log('Stock column seems to exist, updating records...');
      
      // Update all records with default stock values
      const { error: updateAllError } = await supabase
        .from('device_catalog')
        .update({ stock: 10 })
        .neq('id', 0); // Update all records
      
      if (updateAllError) {
        console.error('Error updating all records:', updateAllError);
        return;
      }
      
      console.log('All records updated with default stock values');
    }
    
  } catch (error) {
    console.error('Script failed:', error);
  }
}

addStockColumn();