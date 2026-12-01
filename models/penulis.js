module.exports = (sequelize, DataTypes) => {
    const Penulis = sequelize.define("Penulis", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
            
        },
        nama: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        deskripsi: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, 
    {
        tableName: "penulis",
        timestamps: true
    });

    Penulis.associate = (models) => {
        Penulis.belongsToMany(models.Komik, {
            through: "komik_penulis",
            foreignKey: "penulis_id",
            otherKey: "komik_id",
            as: "komik"
        });
    };

    return Penulis;
};