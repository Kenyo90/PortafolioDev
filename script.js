
perfil=document.querySelector('.perfil')
perfil.style.position = 'relative'; // corregido
spinner =document.createElement('span')
perfil.appendChild(spinner )
// 2. Estilos del spinner desde JavaScript
Object.assign(spinner.style, {
  width: '188px',
  height: '35px',
  backgroundColor:'#1b641cff',
  border:'50deg',
  zIndex :'-1',
  position: 'absolute',
  top: '8px',
  left: '68px',
  animation: 'spiner 3s linear infinite',
});

const style = document.createElement('style');
style.textContent = `
@keyframes spiner {
  0% {
    transform: rotate(0deg);
    border-top: 0.5px solid #10de40ff;
  }
    25% {
    transform: rotate(0deg);
    border-right: 0.5px solid #10de40ff;
    }
    75% {
    transform: rotate(0deg);
    border-bottom: 0.5px solid #10de40ff;
    }
  100% {
    transform: rotate(0deg);
    border-left: 0.5px solid #10de40ff;
  }
}
`;
document.head.appendChild(style);




