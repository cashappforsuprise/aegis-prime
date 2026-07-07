import dotenv from 'dotenv';

dotenv.config();

const NODE_ENV = process.env.NODE_ENV || 'development';

console.log(`Running cleanup task in ${NODE_ENV} mode`);

const cleanup = async () => {
  try {
    console.log('Starting cleanup operations...');
    // Add your cleanup logic here
    console.log('Cleanup completed successfully');
  } catch (error) {
    console.error('Error during cleanup:', error);
    process.exit(1);
  }
};

// Run cleanup
(async () => {
  await cleanup();
  process.exit(0);
})();
