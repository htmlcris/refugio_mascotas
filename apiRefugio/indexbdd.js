import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req,res)=>res.send('API Refugio iniciada con Supabase'));
app.get('/mascotas', async(req,res)=>{
    const buscar = req.query.buscar;
    const {data,error}=await supabase.from('mascotas').select('*').order('id');
    if(error) return res.status(500).json({mensaje:error.message});
    // Igual que find y filter utilizados en clase.
    let mascotas=data;
    if(buscar){const texto=String(buscar).toLowerCase();mascotas=data.filter(p=>p.nombre.toLowerCase().includes(texto)||p.especie.toLowerCase().includes(texto));}
    res.json(mascotas);
});
app.get('/mascotas/:id', async(req,res)=>{
    const id=Number(req.params.id);
    if(!Number.isInteger(id)||id<1) return res.status(404).json({mensaje:'Mascota no encontrada'});
    const {data,error}=await supabase.from('mascotas').select('*').eq('id',id).maybeSingle();
    if(error) return res.status(500).json({mensaje:error.message});
    if(!data) return res.status(404).json({mensaje:'Mascota no encontrada'});
    res.json(data);
});
app.post('/mascotas', async(req,res)=>{
    const {nombre,especie,edad,tamano,estadoSalud,descripcion,adoptado=false,imagen}=req.body;
    if(typeof nombre!=='string'||!nombre.trim()||!['Perro','Gato','Otro'].includes(especie)||!Number.isFinite(edad)||edad<0||!['Pequeño','Mediano','Grande'].includes(tamano)||typeof estadoSalud!=='string'||!estadoSalud.trim()||typeof adoptado!=='boolean') return res.status(400).json({mensaje:'Datos de mascota inválidos'});
    const nuevo={nombre,especie,edad,tamano,estadoSalud,descripcion:descripcion||'',adoptado,imagen:imagen||null};
    const {data,error}=await supabase.from('mascotas').insert([nuevo]).select();
    if(error) return res.status(500).json({mensaje:error.message});
    res.status(201).json(data[0]);
});
app.post('/solicitudes', async(req,res)=>{
    const {mascotaId,nombre,correo,telefono,motivo}=req.body;
    if(!Number.isInteger(mascotaId)||mascotaId<1||typeof nombre!=='string'||!nombre.trim()||typeof correo!=='string'||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)||typeof telefono!=='string'||!telefono.trim()||typeof motivo!=='string'||!motivo.trim()) return res.status(400).json({mensaje:'Datos de solicitud inválidos'});
    const fecha=new Date().toISOString().slice(0,10);
    const {data:mascota,error:fallo}=await supabase.from('mascotas').select('*').eq('id',mascotaId).maybeSingle();
    if(fallo) return res.status(500).json({mensaje:fallo.message});
    if(!mascota) return res.status(404).json({mensaje:'Mascota no encontrada'});
    if(mascota.adoptado) return res.status(400).json({mensaje:'La mascota ya fue adoptada'});
    const {data,error}=await supabase.from('solicitudes').insert([{mascotaId,nombre,correo,telefono,motivo,fecha}]).select();
    if(error) return res.status(500).json({mensaje:error.message});
    res.status(201).json(data[0]);
});
app.listen(3000,()=>console.log('Servidor activo http://localhost:3000'));
