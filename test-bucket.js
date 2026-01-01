// Test script to verify advertisements bucket exists
// Run this in browser console on your admin page

(async () => {
    const { supabase } = await import('./src/integrations/supabase/client.ts');

    console.log('Testing Supabase Storage...');

    // List all buckets
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();

    if (bucketsError) {
        console.error('Error listing buckets:', bucketsError);
    } else {
        console.log('Available buckets:', buckets);
        const adsBucket = buckets.find(b => b.name === 'advertisements');
        if (adsBucket) {
            console.log('✅ advertisements bucket found:', adsBucket);
        } else {
            console.log('❌ advertisements bucket NOT found');
            console.log('Available bucket names:', buckets.map(b => b.name));
        }
    }

    // Try to list files in advertisements bucket
    const { data: files, error: filesError } = await supabase.storage
        .from('advertisements')
        .list();

    if (filesError) {
        console.error('Error accessing advertisements bucket:', filesError);
    } else {
        console.log('✅ Can access advertisements bucket, files:', files);
    }
})();
