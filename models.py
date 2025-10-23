from sqlalchemy import Column, Integer, String, Boolean
from database import Base

class CarroDB(Base):
    __tablename__ = "carros"

    id = Column(String, primary_key=True, index=True)
    marca = Column(String, index=True)
    modelo = Column(Integer)

class CelularDB(Base):
    __tablename__ = "celulares"

    id = Column(String, primary_key=True, index=True)
    marca = Column(String, index=True)
    referencia = Column(String, index=True)

class ClienteDB(Base):
    __tablename__ = "clientes"

    id = Column(String, primary_key=True, index=True)
    nombre = Column(String, index=True)
    direccion = Column(String, index=True)
    celular = Column(Integer)

class ProveedorDB(Base):
    __tablename__ = "proveedores"

    id = Column(String, primary_key=True, index=True)
    nombre = Column(String, index=True)
    contacto = Column(Integer)
    activo = Column(Boolean, default=True)

