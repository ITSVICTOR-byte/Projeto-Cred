import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile, 
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  EmailAuthProvider,
  verifyBeforeUpdateEmail,
  reauthenticateWithCredential,
  updatePassword
} from "firebase/auth";
import { 
  getFirestore, 
  collection, 
  deleteDoc,
  addDoc, 
  setDoc,
  query, 
  where, 
  getDocs, 
  getDoc,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  increment,
  limit
} from "firebase/firestore";

// --- CONFIGURAÇÃO (MANTENHA A SUA SE FOR DIFERENTE) ---
const firebaseConfig = {
  apiKey: "AIzaSyBAtbujrPyI1T3b1b9OWA2pv4SBlrO816A",
  authDomain: "app-financeiro-d10a7.firebaseapp.com",
  projectId: "app-financeiro-d10a7",
  storageBucket: "app-financeiro-d10a7.firebasestorage.app",
  messagingSenderId: "738890146820",
  appId: "1:738890146820:web:3c134ed3c3eb400a820151",
  measurementId: "G-N7MJQKXD4J"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- 🔔 SISTEMA DE NOTIFICAÇÕES (NOVO) ---

// Cria uma notificação no banco
export const createNotification = async (userId, title, message, type = 'info', iconData = null) => {
  try {
    await addDoc(collection(db, "notifications"), {
      userId: userId,
      title: title,
      message: message,
      type: type, // 'success' (verde), 'warning' (amarelo), 'info' (azul)
      iconData: iconData, // Ex: { initials: 'VS', name: 'Victor' }
      read: false,
      date: serverTimestamp()
    });
  } catch (error) {
    console.error("Erro ao criar notificação:", error);
  }
};

// Busca as notificações do usuário
export const getUserNotifications = async (userId) => {
  try {


console.log("🔎 INICIANDO BUSCA DE NOTIFICAÇÕES");
    console.log("👤 Procurando para o ID:", userId);

    const q = query(
      collection(db, "notifications"), 
      where("userId", "==", userId),
      //orderBy("date", "desc"),
      limit(20)
    );
    const querySnapshot = await getDocs(q);
    const list = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const dateObj = data.date ? data.date.toDate() : new Date();
      list.push({ 
        id: doc.id, 
        ...data,
        timeAgo: dateObj.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' às ' + dateObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      });
    });
    return { success: true, data: list };s
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// --- FUNÇÕES AUXILIARES (Transações/Extrato) ---
export const addTransaction = async (userId, type, label, amount) => {
  try {
    const docRef = await addDoc(collection(db, "transactions"), {
      userId: userId,
      type: type,
      label: label, 
      amount: Number(amount),
      date: serverTimestamp()
    });
    return docRef.id; // <--- AGORA RETORNA O ID (O Código de Autenticação)
  } catch (error) {
    console.error("Erro transaction:", error);
    return null;
  }
};

// --- FUNÇÕES PRINCIPAIS ---

export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Agora aceita 'addressData' também
export const registerUser = async (email, password, name, addressData) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await updateProfile(user, { displayName: name });
    
    // Salva tudo no banco, incluindo o endereço
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name: name,
      email: email,
      role: "client",
      balance: 0,
      address: addressData || {}, // <--- AQUI ESTÁ O SEGREDO
      createdAt: serverTimestamp()
    });
    
    await createNotification(user.uid, "Bem-vindo!", "Sua conta foi criada com sucesso.", "success");

    return { success: true, user: user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getUserProfile = async (userId) => {
  try {
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      return { success: true, data: userSnap.data() };
    } else {
      return { success: false, error: "Usuário não encontrado" };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const createLoanRequest = async (userId, amount, installments, date) => {
  try {
    await addDoc(collection(db, "loans"), {
      userId: userId,
      amount: Number(amount),
      installments: Number(installments),
      firstDueDate: date,
      status: "em_analise",
      requestDate: serverTimestamp(),
      installmentsPaid: 0
    });
    // Notificação
    await createNotification(userId, "Solicitação Recebida", `Seu pedido de R$ ${amount} está em análise.`, "info");
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getUserLoans = async (userId) => {
  try {
    const q = query(collection(db, "loans"), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    const loans = [];
    querySnapshot.forEach((doc) => {
      loans.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: loans };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const payInstallment = async (userId, loanId, currentBalance, installmentValue) => {
  try {
    if (currentBalance < installmentValue) return { success: false, error: "Saldo insuficiente." };

    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, { balance: currentBalance - installmentValue });

    const loanRef = doc(db, "loans", loanId);
    await updateDoc(loanRef, { installmentsPaid: increment(1) });

    await addTransaction(userId, 'out', 'Pagamento Parcela', installmentValue);
    
    // Notificação de Pagamento
    await createNotification(userId, "Pagamento Confirmado", `Parcela de R$ ${installmentValue.toFixed(2)} paga com sucesso.`, "success");

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// --- GERENCIAMENTO DE CHAVES PIX ---

// 1. Cadastrar uma nova chave
export const addPixKey = async (userId, key, type) => {
  try {
    // Verifica se a chave já existe (Chaves Pix são únicas no mundo!)
    const q = query(collection(db, "pix_keys"), where("key", "==", key));
    const snap = await getDocs(q);
    
    if (!snap.empty) {
        return { success: false, error: "Esta chave Pix já está em uso por outro usuário." };
    }

    // Cria a chave vinculada ao usuário
    await addDoc(collection(db, "pix_keys"), {
        userId: userId,
        key: key,
        type: type, // 'cpf', 'email', 'phone', 'random'
        createdAt: serverTimestamp()
    });

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// 2. Listar minhas chaves
export const getMyPixKeys = async (userId) => {
  try {
    const q = query(collection(db, "pix_keys"), where("userId", "==", userId));
    const snap = await getDocs(q);
    const list = [];
    snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
    return { success: true, data: list };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// 3. Deletar chave
export const deletePixKey = async (keyId) => {
    try {
        await deleteDoc(doc(db, "pix_keys", keyId)); // Precisa importar deleteDoc
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// --- ATUALIZAÇÃO DA TRANSFERÊNCIA (O PULO DO GATO) ---

export const sendPixTransfer = async (senderId, receiverKey, amount) => {
  try {
    const value = Number(amount);
    
    // 1. Busca quem vai RECEBER
    // Tenta achar na tabela de chaves Pix primeiro
    let receiverId = null;
    let receiverName = "";
    
    // (Lógica simplificada de busca para garantir funcionamento)
    const qKey = query(collection(db, "pix_keys"), where("key", "==", receiverKey));
    const keySnap = await getDocs(qKey);

    if (!keySnap.empty) {
        receiverId = keySnap.docs[0].data().userId;
        const userRef = doc(db, "users", receiverId);
        const userSnap = await getDoc(userRef);
        if(userSnap.exists()) receiverName = userSnap.data().name;
    } else {
        // Se não achar chave, tenta por e-mail direto (legado)
        const qUser = query(collection(db, "users"), where("email", "==", receiverKey));
        const userSnap = await getDocs(qUser);
        if (!userSnap.empty) {
            receiverId = userSnap.docs[0].id;
            receiverName = userSnap.docs[0].data().name;
        }
    }

    if (!receiverId) return { success: false, error: "Chave Pix não encontrada." };
    if (receiverId === senderId) return { success: false, error: "Não pode transferir para si mesmo." };

    // 2. Busca quem vai PAGAR (Você) -> AQUI ESTAVA O ERRO
    const senderRef = doc(db, "users", senderId);
    const senderSnap = await getDoc(senderRef);
    
    // --- ESTA LINHA É CRUCIAL: CRIA A VARIÁVEL ---
    const senderData = senderSnap.data(); 
    // ---------------------------------------------

    // Agora podemos usar senderData com segurança
    if (senderData.balance < value) return { success: false, error: "Saldo insuficiente." };

    // 3. Atualiza saldos
    await updateDoc(senderRef, { balance: senderData.balance - value });
    const receiverRef = doc(db, "users", receiverId);
    const receiverSnap = await getDoc(receiverRef);
    await updateDoc(receiverRef, { balance: (receiverSnap.data().balance || 0) + value });

    // 4. Extratos e Notificações
    const transactionId = await addTransaction(senderId, 'out', `Pix para ${receiverName}`, value);
    await addTransaction(receiverId, 'in', `Pix de ${senderData.name}`, value);

    // Notificações
    await createNotification(senderId, "Pix Enviado", `Para: ${receiverName}\nValor: R$ ${value.toFixed(2)}`, "success");
    await createNotification(receiverId, "Pix Recebido", `De: ${senderData.name}\nValor: R$ ${value.toFixed(2)}`, "success");

    // Retorno completo para o comprovante
    return { 
        success: true, 
        receiverName: receiverName, 
        senderName: senderData.name, 
        transactionId: transactionId 
    };

  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const calculateUserScore = async (userId) => {
    // ... (Mantenha sua função de score igual, não mudou nada) ...
    // Se precisar, copie a do passo anterior, mas ela não afeta as notificações.
    // Para simplificar o copy-paste, vou retornar um dummy aqui se você não tiver salvo
    // Se já tiver a função calculateUserScore, mantenha a sua!
    return { success: true, score: 500, limit: 1000, rating: "Normal" };
};


// Atualizar dados do perfil
// Atualizar dados do perfil (Apenas Texto)
export const updateUserProfile = async (userId, data) => {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, data);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};


// Função para Trocar Senha (Exige a senha antiga por segurança)
export const changeUserPassword = async (currentPassword, newPassword) => {
  try {
    const user = auth.currentUser;
    if (!user) return { success: false, error: "Usuário não logado." };

    // 1. Re-autentica o usuário (Segurança: garante que é ele mesmo)
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    await reauthenticateWithCredential(user, credential);

    // 2. Atualiza a senha
    await updatePassword(user, newPassword);

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};


export const getRecentTransactions = async (userId) => {
  try {
    const q = query(
      collection(db, "transactions"), 
      where("userId", "==", userId),
      orderBy("date", "desc"),
      limit(10)
    );
    const querySnapshot = await getDocs(q);
    const list = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const dateObj = data.date ? data.date.toDate() : new Date();
      list.push({ 
        id: doc.id, 
        ...data,
        formattedDate: dateObj.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
        formattedTime: dateObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      });
    });
    return { success: true, data: list };
  } catch (error) {
    return { success: false, data: [] };
  }
};


export const generateRandomPixKey = async (userId) => {
  try {
    // 1. Faxina: Busca se já existe uma chave aleatória antiga
    const q = query(
        collection(db, "pix_keys"), 
        where("userId", "==", userId),
        where("type", "==", "random")
    );
    const snap = await getDocs(q);
    
    // Se achar, deleta todas as antigas
    snap.forEach(async (docSnap) => {
        await deleteDoc(doc(db, "pix_keys", docSnap.id)); 
    });

    // 2. Gera uma chave nova (simulando letras e números)
    const randomString = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const newKey = `${randomString}-${userId.substring(0,4)}`; 

    // 3. Salva a nova
    await addDoc(collection(db, "pix_keys"), {
        userId: userId,
        key: newKey,
        type: "random",
        createdAt: serverTimestamp()
    });

    return { success: true, key: newKey };

  } catch (error) {
    return { success: false, error: error.message };
  }
};



// Função para atualizar E-mail com segurança
export const updateUserEmail = async (currentPassword, newEmail) => {
  try {
    const user = auth.currentUser;
    
    // 1. Cria a credencial com a senha que o usuário digitou
    // IMPORTANTE: Certifique-se de ter importado EmailAuthProvider e reauthenticateWithCredential no topo
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    
    // 2. Re-autentica (Prova que é ele mesmo)
    await reauthenticateWithCredential(user, credential);
    
    // 3. Manda o e-mail de verificação para o novo endereço (Atualização: verifyBeforeUpdateEmail é o novo padrão)
    // Se der erro de 'verifyBeforeUpdateEmail is not defined', adicione no import do firebase/auth
    await verifyBeforeUpdateEmail(user, newEmail);
    
    // 4. Atualiza no banco de dados visualmente também
    const userRef = doc(db, "users", user.uid);
    await updateDoc(userRef, { email: newEmail });

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};



// Função para Pagar Boleto / Código de Barras
export const payBill = async (userId, barcode, amount) => {
  try {
    const value = Number(amount);
    
    // 1. Verifica Saldo
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);
    const userData = userSnap.data();

    if (userData.balance < value) return { success: false, error: "Saldo insuficiente." };

    // 2. Desconta
    await updateDoc(userRef, { balance: userData.balance - value });

    // 3. Extrato
    const docId = await addTransaction(userId, 'out', 'Pagamento de Boleto', value);

    // 4. Notificação
    await createNotification(userId, "Pagamento Realizado", `Boleto pago com sucesso.\nValor: R$ ${value.toFixed(2)}`, "success");

    return { success: true, transactionId: docId };
  } catch (error) {
    return { success: false, error: error.message };
  }
};




export { auth, db };