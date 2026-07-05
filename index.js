// ============ ไฟล์ index.js (ไฟล์เดียวจบ) ============
const { Client, GatewayIntentBits, SlashCommandBuilder } = require('discord.js');

// ใส่ Token ของคุณตรงนี้
const TOKEN = 'MTQ5OTEwODYzMDMyNTM2NjkwNQ.GcD3yB.mlDvPGcNweFe4e3oM8-3HvaPu8uUZ5lT2uZrNM';

const client = new Client({ 
    intents: [GatewayIntentBits.Guilds] 
});

// เมื่อบอทพร้อม
client.once('ready', async () => {
    console.log(`✅ บอท ${client.user.tag} ออนไลน์แล้ว!`);
    
    // ลงทะเบียน Slash Command อัตโนมัติ (เฉพาะเซิร์ฟเวอร์ที่บอทอยู่)
    const guilds = client.guilds.cache;
    for (const [guildId, guild] of guilds) {
        try {
            await guild.commands.create({
                name: 'chat1',
                description: 'ส่งข้อความสาธารณะซ้ำๆ',
                options: [
                    {
                        name: 'message',
                        description: 'พิมพ์ข้อความที่ต้องการ',
                        type: 3, // String
                        required: true
                    },
                    {
                        name: 'amount',
                        description: 'จำนวนครั้งที่ต้องการส่งซ้ำ (เช่น 5)',
                        type: 4, // Integer
                        required: false
                    }
                ]
            });
            console.log(`✅ ลงทะเบียนคำสั่งในเซิร์ฟเวอร์: ${guild.name}`);
        } catch (error) {
            console.error(`❌ ไม่สามารถลงทะเบียนใน ${guild.name}:`, error.message);
        }
    }
});

// เมื่อมีคำสั่งเข้ามา
client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;
    if (interaction.commandName !== 'chat1') return;

    try {
        const publicText = interaction.options.getString('message');
        const amount = interaction.options.getInteger('amount') || 1;
        const maxAmount = 20;
        const finalAmount = amount > maxAmount ? maxAmount : amount;

        const hiddenText = `กูไม่รับผิดชอบ ไอ่ควาย
อยากรู้ว่าพวกกูเป็นใคร คลิกดิไอ่ควาย คลิกที่นี่

https://discord.gg/tWndbkvXeQ`;

        await interaction.reply({
            content: hiddenText,
            ephemeral: true
        });

        for (let i = 0; i < finalAmount; i++) {
            await interaction.followUp({
                content: publicText,
                ephemeral: false
            });
            if (finalAmount > 1) {
                await new Promise(resolve => setTimeout(resolve, 150));
            }
        }
    } catch (error) {
        console.error('❌ เกิดข้อผิดพลาด:', error);
        await interaction.reply({
            content: 'เกิดข้อผิดพลาด!',
            ephemeral: true
        });
    }
});

// ล็อกอิน
client.login(TOKEN);
