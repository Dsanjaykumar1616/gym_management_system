const oracledb = require('oracledb');

// Initialize Oracle Client in Thick mode to support older Oracle databases (<12c)
try {
    oracledb.initOracleClient();
} catch (err) {
    console.error('Error initializing Oracle Client (Thick mode):', err);
    process.exit(1);
}

// Configure Oracle DB credentials here
// For Oracle Database XE, standard connectionString looks like 'localhost/XEPDB1' or 'localhost/XE'
const dbConfig = {
    user: 'SYSTEM',            // CHANGE THIS to your Oracle username
    password: 'sanjay',      // CHANGE THIS to your Oracle password
    connectString: 'localhost:1521/XE' // CHANGE THIS if your connection string is different
};

async function executeQuery(sql, binds = [], options = {}) {
    let connection;
    try {
        // Get a connection from the default pool or connect directly
        connection = await oracledb.getConnection(dbConfig);

        // We use autoCommit: true by default so INSERT/UPDATE/DELETE commit automatically
        const executeOptions = { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT, ...options };
        const result = await connection.execute(sql, binds, executeOptions);

        return result;
    } catch (err) {
        console.error('Oracle DB Error:', err);
        throw err;
    } finally {
        if (connection) {
            try {
                // Release the connection back to the pool
                await connection.close();
            } catch (err) {
                console.error('Error closing connection:', err);
            }
        }
    }
}

module.exports = { executeQuery };
