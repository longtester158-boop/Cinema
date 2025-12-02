const { getConnection, sql } = require('../config/database');

async function runMoreTests() {
  try {
    const pool = await getConnection();

    // 1) SP_CAPNHATTONGTIEN_DATVE on an example DatVeID
    const datVeId = 9; // change if needed
    console.log(`Calling SP_CAPNHATTONGTIEN_DATVE for DatVeID=${datVeId}`);
    try {
      await pool.request().input('DATVEID', sql.Int, datVeId).execute('SP_CAPNHATTONGTIEN_DATVE');
      const result = await pool.request().input('DatVeID', sql.Int, datVeId).query('SELECT DatVeID, TongTien FROM DatVe WHERE DatVeID = @DatVeID');
      console.log('DatVe after SP_CAPNHATTONGTIEN_DATVE:', result.recordset[0]);
    } catch (err) {
      console.error('Error calling SP_CAPNHATTONGTIEN_DATVE:', err.message || err);
    }

    // 2) SP_THEMPHIMMOI - try to create a new movie
    const now = Date.now();
    const movieTitle = `UnitTest Movie ${now}`;
    console.log(`Calling SP_THEMPHIMMOI to add '${movieTitle}'`);
    try {
      const r = await pool.request()
        .input('TENPHIM', sql.NVarChar, movieTitle)
        .input('DAODIEN', sql.NVarChar, 'Test Director')
        .input('THELOAIID', sql.Int, 1)
        .input('THOILUONGPHUT', sql.Int, 120)
        .input('NGAYCONGCHIEU', sql.Date, new Date())
        .input('PHANLOAI', sql.VarChar, 'P')
        .execute('SP_THEMPHIMMOI');

      console.log('SP_THEMPHIMMOI result.returnValue:', r.returnValue);
      if (r.returnValue === 0) {
        // get the movie id
        const movie = await pool.request().input('TenPhim', sql.NVarChar, movieTitle).query('SELECT PhimID FROM Phim WHERE TenPhim = @TenPhim');
        const phimID = movie.recordset[0] && movie.recordset[0].PhimID;
        console.log('Movie added, PhimID:', phimID);

        // Clean up: delete added movie
        await pool.request().input('PhimID', sql.Int, phimID).query('DELETE FROM Phim WHERE PhimID = @PhimID');
        console.log(`Deleted test movie (PhimID=${phimID})`);
      } else if (r.returnValue === 2) {
        console.log('SP_THEMPHIMMOI returned 2: movie may already exist');
      } else {
        console.log('SP_THEMPHIMMOI returned code:', r.returnValue);
      }
    } catch (err) {
      console.error('Error calling SP_THEMPHIMMOI:', err.message || err);
    }

    console.log('All done.');
    process.exit(0);
  } catch (err) {
    console.error('Error running more SP tests:', err);
    process.exit(1);
  }
}

runMoreTests();
