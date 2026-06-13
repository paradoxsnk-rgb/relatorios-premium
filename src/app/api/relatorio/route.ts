import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { titulo, tipo, conteudo } = body;

    // Aqui você pode salvar no banco de dados, gerar PDF, etc.
    // Por enquanto, retornamos um ID mock
    const id = `rel-${Date.now()}`;

    return NextResponse.json({
      success: true,
      id,
      url: `/relatorio/${id}`,
      message: "Relatório gerado com sucesso",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Erro ao gerar relatório" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "API de relatórios - Use POST para criar",
  });
}
