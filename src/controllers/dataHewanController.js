import prisma from '../config/database.js';
export const getAllHewan = async (req, res) => {
  try {
    const data = await prisma.data_Hewan.findMany();

    res.json({
      message: 'Berhasil ambil data',
      data
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createHewan = async (req, res) => {
  try {
    const {
      nama_majikan,
      nama_hewan,
      umur_hewan,
      beratbadan_hewan,
      jenis_hewan,
      waktu_penitipan
    } = req.body;

    const data = await prisma.data_Hewan.create({
      data: {
        nama_majikan,
        nama_hewan,
        umur_hewan: parseFloat(umur_hewan),
        beratbadan_hewan: parseFloat(beratbadan_hewan),
        jenis_hewan,
        waktu_penitipan: parseFloat(waktu_penitipan)
      }
    });

    res.status(201).json({
      message: 'Data berhasil ditambah',
      data
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getHewanById = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await prisma.data_Hewan.findUnique({
      where: { id }
    });

    if (!data) {
      return res.status(404).json({ message: 'Data tidak ditemukan' });
    }

    res.json(data);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// update
export const updateHewan = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await prisma.data_Hewan.update({
      where: { id },
      data: req.body
    });

    res.json({
      message: 'Berhasil update',
      data
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// delete
export const deleteHewan = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.data_Hewan.delete({
      where: { id }
    });

    res.json({ message: 'Berhasil dihapus' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};