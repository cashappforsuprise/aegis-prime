import dotenv from 'dotenv';

dotenv.config();

const NODE_ENV = process.env.NODE_ENV || 'development';

console.log(`Starting Aegis Prime Worker in ${NODE_ENV} mode`);

// Worker job processing
const processJobs = async () => {
  try {
    console.log('Processing background jobs...');
    // Add your background job logic here
    console.log('Jobs processed successfully');
  } catch (error) {
    console.error('Error processing jobs:', error);
  }
};

// Run worker
(async () => {
  console.log('Worker started');
  
  // Process jobs every 30 seconds
  setInterval(processJobs, 30000);
  
  // Run immediately
  await processJobs();
})();
