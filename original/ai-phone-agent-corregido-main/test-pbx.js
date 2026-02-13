const { Api } = require('zadarma-api');

const client = new Api('KEY', 'SECRET');

async function testPBX() {
  console.log('=== TEST LLAMADA PBX ===\n');

  try {
    const balance = await client.getBalance();
    console.log('Balance:', balance.balance, balance.currency);
  } catch (err) {
    console.log('Error balance:', err.message);
  }

  const extension = '547736-100';
  console.log('\nExtension:', extension);
  console.log('Destino: 34610243061\n');

  try {
    const result = await client.call('/v1/pbx/request/', {
      from: extension,
      to: '34610243061'
    });

    console.log('Resultado:', result);
    console.log('\nEsperando 12 segundos...\n');
    await new Promise(resolve => setTimeout(resolve, 12000));
  } catch (error) {
    console.log('Error:', error.message);
  }

  console.log('\n=== COMPLETADO ===\n');
}

testPBX();