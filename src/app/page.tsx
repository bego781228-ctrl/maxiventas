"use client";

import { useState } from "react";

interface Cliente {
  id: number;
  nombre: string;
  apellido: string;
  empresa: string;
  telefono: string;
  correo: string;
  estatus: string;
  puesto: string;
  primerMes: string;
  segundoMes: string;
}

const clientesIniciales: Cliente[] = [
  { id: 1, nombre: "Carlos", apellido: "Méndez", empresa: "TechSol SA", telefono: "555-1234", correo: "carlos@techsol.com", estatus: "Activo", puesto: "Gerente de IT", primerMes: "$15,000", segundoMes: "$22,000" },
  { id: 2, nombre: "María", apellido: "López", empresa: "Diseño Creativo", telefono: "555-5678", correo: "maria@disenocreativo.com", estatus: "En seguimiento", puesto: "Directora Creativa", primerMes: "$8,500", segundoMes: "$12,000" },
  { id: 3, nombre: "Roberto", apellido: "García", empresa: "Construcciones del Norte", telefono: "555-9012", correo: "roberto@cnorte.com", estatus: "Activo", puesto: "Jefe de Obra", primerMes: "$30,000", segundoMes: "$35,000" },
  { id: 4, nombre: "Ana", apellido: "Ramírez", empresa: "Clínica Santa Fe", telefono: "555-3456", correo: "ana@santafe.com", estatus: "Inactivo", puesto: "Admin. de Clinica", primerMes: "$5,000", segundoMes: "$0" },
  { id: 5, nombre: "Luis", apellido: "Hernández", empresa: "Grupo Logístico MX", telefono: "555-7890", correo: "luis@glmex.com", estatus: "Activo", puesto: "Coordinador Logístico", primerMes: "$18,000", segundoMes: "$25,000" },
  { id: 6, nombre: "Sofía", apellido: "Torres", empresa: "Boutique Elegance", telefono: "555-2345", correo: "sofia@elegance.com", estatus: "En seguimiento", puesto: "Gerente de Ventas", primerMes: "$9,000", segundoMes: "$14,500" },
  { id: 7, nombre: "Fernando", apellido: "Díaz", empresa: "Inversiones Delta", telefono: "555-6789", correo: "fernando@delta.com", estatus: "Activo", puesto: "Director Financiero", primerMes: "$40,000", segundoMes: "$50,000" },
  { id: 8, nombre: "Laura", apellido: "Morales", empresa: "Estudio Legal LM", telefono: "555-0123", correo: "laura@legallm.com", estatus: "Inactivo", puesto: "Asociada Senior", primerMes: "$3,000", segundoMes: "$0" },
  { id: 9, nombre: "Miguel", apellido: "Ruiz", empresa: "Transportes Rápidos", telefono: "555-4567", correo: "miguel@rapidost.com", estatus: "En seguimiento", puesto: "Supervisor de Flota", primerMes: "$11,000", segundoMes: "$16,000" },
  { id: 10, nombre: "Elena", apellido: "Castillo", empresa: "Alimentos Frescos", telefono: "555-8901", correo: "elena@frescos.com", estatus: "Activo", puesto: "Jefa de Compras", primerMes: "$20,000", segundoMes: "$28,000" },
];

function estatusColor(estatus: string) {
  switch (estatus) {
    case "Activo":
      return "bg-green-100 text-green-800";
    case "En seguimiento":
      return "bg-yellow-100 text-yellow-800";
    case "Inactivo":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export default function Home() {
  const [clientes, setClientes] = useState<Cliente[]>(clientesIniciales);

  const handleEliminar = (id: number) => {
    setClientes(clientes.filter((c) => c.id !== id));
  };

  const handleEditar = (cliente: Cliente) => {
    alert(`Editar: ${cliente.nombre} ${cliente.apellido}`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-bold mb-6">Clientes</h1>

      {/* Tabla para pantallas medianas y grandes */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500">
              <th className="py-3 px-4 font-medium">Nombre</th>
              <th className="py-3 px-4 font-medium">Apellido</th>
              <th className="py-3 px-4 font-medium">Empresa</th>
              <th className="py-3 px-4 font-medium">Teléfono</th>
              <th className="py-3 px-4 font-medium">Correo</th>
              <th className="py-3 px-4 font-medium">Estatus</th>
              <th className="py-3 px-4 font-medium">Puesto</th>
              <th className="py-3 px-4 font-medium">1er Mes</th>
              <th className="py-3 px-4 font-medium">2do Mes</th>
              <th className="py-3 px-4 font-medium text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">{cliente.nombre}</td>
                <td className="py-3 px-4">{cliente.apellido}</td>
                <td className="py-3 px-4">{cliente.empresa}</td>
                <td className="py-3 px-4">{cliente.telefono}</td>
                <td className="py-3 px-4">{cliente.correo}</td>
                <td className="py-3 px-4">
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${estatusColor(cliente.estatus)}`}>
                    {cliente.estatus}
                  </span>
                </td>
                <td className="py-3 px-4">{cliente.puesto}</td>
                <td className="py-3 px-4">{cliente.primerMes}</td>
                <td className="py-3 px-4">{cliente.segundoMes}</td>
                <td className="py-3 px-4 text-right space-x-2">
                  <button
                    onClick={() => handleEditar(cliente)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleEliminar(cliente.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tarjetas para pantallas pequeñas */}
      <div className="md:hidden space-y-3">
        {clientes.map((cliente) => (
          <div key={cliente.id} className="border border-gray-200 rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{cliente.nombre} {cliente.apellido}</span>
              <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${estatusColor(cliente.estatus)}`}>
                {cliente.estatus}
              </span>
            </div>
            <p className="text-sm text-gray-500">{cliente.empresa}</p>
            <p className="text-sm text-gray-500">{cliente.telefono}</p>
            <p className="text-sm text-gray-500">{cliente.correo}</p>
            <p className="text-sm text-gray-500"><span className="font-medium text-gray-700">Puesto:</span> {cliente.puesto}</p>
            <p className="text-sm text-gray-500"><span className="font-medium text-gray-700">1er Mes:</span> {cliente.primerMes}</p>
            <p className="text-sm text-gray-500"><span className="font-medium text-gray-700">2do Mes:</span> {cliente.segundoMes}</p>
            <div className="flex gap-3 pt-1">
              <button
                onClick={() => handleEditar(cliente)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Editar
              </button>
              <button
                onClick={() => handleEliminar(cliente.id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
