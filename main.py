from fastapi import FastAPI, HTTPException, Request, Depends
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from typing import List
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session # Esta es la que falta
from database import SessionLocal, engine
import models

# Crea las tablas en la base de datos si no existen
models.Base.metadata.create_all(bind=engine)
print("BASE DE DATOS CREADA")
# Dependencia para obtener sesión de base de datos
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
    
# Modelo de datos de los endpoints utilizando Pydantic
class Celular(BaseModel):
    id: str
    marca: str
    referencia: str

class Cliente(BaseModel):
    id: str
    nombre: str
    direccion: str
    celular: int

class Proveedor(BaseModel):
    id: str
    nombre: str
    contacto: int
    activo: bool

class Config:
    orm_mode = True
    
# Datos simulados
celulares = [
    Celular(id="1", marca="Iphone", referencia="12pro"),
    Celular(id="2", marca="Xiaomi", referencia="14pro"),
]

# Crear la aplicación FastAPI
app = FastAPI()
templates = Jinja2Templates(directory="templates")

# Servir archivos estáticos
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})


@app.get("/celulares", response_model=List[Celular])
def get_celulares(db: Session = Depends(get_db)):
    try:
        data = db.query(models.CelularDB).all()
        print("Celulares encontrados:", data)
        return data
    except Exception as e:
        print("ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/clientes", response_model=List[Cliente])
def get_cliente(db: Session = Depends(get_db)):
    try:
        data = db.query(models.ClienteDB).all()
        print("Clientes encontrados:", data)
        return data
    except Exception as e:
        print("ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/proveedores", response_model=List[Proveedor])
def get_proveedor(db: Session = Depends(get_db)):
    try:
        data = db.query(models.ProveedorDB).all()
        print("Proveedores encontrados:", data)
        return data
    except Exception as e:
        print("ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))
    
# Crear endpoints
@app.post("/celulares", status_code=201)
def create_celular(celular: Celular, db: Session = Depends(get_db)):
    db_celular = models.CelularDB(**celular.dict())
    db.add(db_celular)
    db.commit()
    db.refresh(db_celular)
    return {"message": "Celular creado"}

@app.post("/clientes", status_code=201)
def create_cliente(cliente: Cliente, db: Session = Depends(get_db)):
    db_cliente = models.ClienteDB(**cliente.dict())
    db.add(db_cliente)
    db.commit()
    db.refresh(db_cliente)
    return {"message": "Cliente creado"}

@app.post("/proveedores", status_code=201)
def create_proveedor(proveedor: Proveedor, db: Session = Depends(get_db)):
    db_proveedor = models.ProveedorDB(**proveedor.dict())
    db.add(db_proveedor)
    db.commit()
    db.refresh(db_proveedor)
    return {"message": "Proveedor creado"}

# Eliminar un endpoint
#celular
@app.delete("/celulares/{id}")
def delete_celular(id: str, db: Session = Depends(get_db)):
    celular = db.query(models.CelularDB).filter(models.CelularDB.id == id).first()
    if not celular:
        raise HTTPException(status_code=404, detail="Celular no encontrado")
    db.delete(celular)
    db.commit()
    return {"message": "Celular eliminado"}

#cliente
@app.delete("/clientes/{id}")
def delete_cliente(id: str, db: Session = Depends(get_db)):
    cliente = db.query(models.ClienteDB).filter(models.ClienteDB.id == id).first()
    if not cliente:
        raise HTTPException(status_code=404, detail="Clienter no encontrado")
    db.delete(cliente)
    db.commit()
    return {"message": "Cliente eliminado"}

#proveedor
@app.delete("/proveedores/{id}")
def delete_proveedor(id: str, db: Session = Depends(get_db)):
    proveedor = db.query(models.ProveedorDB).filter(models.ProveedorDB.id == id).first()
    if not proveedor:
        raise HTTPException(status_code=404, detail="Proveedor no encontrado")
    db.delete(proveedor)
    db.commit()
    return {"message": "Proveedor eliminado"}

# Actualizar un endpoint
#celular
@app.put("/celulares/{id}")
def update_celular(id: str, celular: Celular, db: Session = Depends(get_db)):
    celular_db = db.query(models.CelularDB).filter(models.CelularDB.id == id).first()
    if not celular_db:
        raise HTTPException(status_code=404, detail="Celular no encontrado")
    celular_db.marca = celular.marca
    celular_db.referencia = celular.referencia
    db.commit()
    return {"message": "Celular actualizado"}

#cliente
@app.put("/clientes/{id}")
def update_cliente(id: str, cliente: Cliente, db: Session = Depends(get_db)):
    cliente_db = db.query(models.ClienteDB).filter(models.ClienteDB.id == id).first()
    if not cliente_db:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    cliente_db.nombre = cliente.nombre
    cliente_db.direccion = cliente.direccion
    cliente_db.celular = cliente.celular
    db.commit()
    return {"message": "Cliente actualizado"}

#proveedor
@app.put("/proveedores/{id}")
def update_proveedor(id: str, proveedor: Proveedor, db: Session = Depends(get_db)):
    proveedor_db = db.query(models.ProveedorDB).filter(models.ProveedorDB.id == id).first()
    if not proveedor_db:
        raise HTTPException(status_code=404, detail="Proveedor no encontrado")
    proveedor_db.nombre = proveedor.nombre
    proveedor_db.contacto = proveedor.contacto
    proveedor_db.activo = proveedor.activo
    db.commit()
    return {"message": "Proveedor actualizado"}