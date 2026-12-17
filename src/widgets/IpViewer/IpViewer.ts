import Spinner from '../../shared/ui/Spinner/Spinner';

const IpViewer = () => {
  return `
    <section class="ip-viewer">
      <div class="ip-viewer__result">
        <div class="ip-viewer__nospin" data-ip-spinner>${Spinner()}</div> <p data-ip-result>IP ещё не загружен</p>
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        Показать мой IP
      </button>
    </section>
  `;
};

export default IpViewer;
