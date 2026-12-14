import { useRef } from "react";
import { Coins, Gift, Sparkles, Wallet } from "lucide-react";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  claimScratchCardThunk,
  resetScratchCardUI,
  setScratchRevealed,
} from "../../store/slice/scratchCard.slice";

import { openReviewDialog } from "../../store/slice/review.slice";

const ScratchCard = () => {
  const dispatch = useAppDispatch();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const claimStarted = useRef(false);
  const reviewOpened = useRef(false);

  const {
    scratchCards,
    wallet,
    selectedScratchCardId,
    reviewBookingId,
    isRevealed,
    isClaimed,
    isClaiming,
  } = useAppSelector((state) => state.scratchCard);

  const scratchCard = scratchCards.find(
    (card) => card._id === selectedScratchCardId,
  );

  if (!scratchCard) return null;

  // Initialize scratch canvas
  const initializeCanvas = (canvas: HTMLCanvasElement | null) => {
    if (!canvas || canvas.dataset.initialized) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";
   ctx.fillStyle = "#A7A7A7";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#FFFFFF";
ctx.font = "bold 22px sans-serif";
ctx.textAlign = "center";
ctx.fillText("SCRATCH HERE", canvas.width / 2, canvas.height / 2);

    canvas.dataset.initialized = "true";
  };

  // Claim reward
  const revealCard = async () => {
    if (claimStarted.current || isClaimed || isClaiming) return;

    claimStarted.current = true;

    try {
      await dispatch(claimScratchCardThunk(scratchCard._id)).unwrap();

      toast.success(`${scratchCard.rewardCoins} coins added to your wallet!`);
    } catch (error: any) {
      claimStarted.current = false;

      dispatch(setScratchRevealed(false));

      toast.error(error?.message || "Unable to claim reward.");

      const canvas = canvasRef.current;

      if (canvas) {
        canvas.dataset.initialized = "";
        initializeCanvas(canvas);
      }
    }
  };

  // Detect scratch percentage
  const scratch = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current || isRevealed || isClaiming) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();

    const x = (event.clientX - rect.left) * (canvas.width / rect.width);

    const y = (event.clientY - rect.top) * (canvas.height / rect.height);

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    let transparentPixels = 0;

    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) {
        transparentPixels++;
      }
    }

    const percentage =
      (transparentPixels / (canvas.width * canvas.height)) * 100;

    if (percentage >= 45) {
      dispatch(setScratchRevealed(true));
      void revealCard();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed || isClaimed || isClaiming) return;

    isDrawing.current = true;

    event.currentTarget.setPointerCapture(event.pointerId);

    scratch(event);
  };

  const handlePointerUp = () => {
    isDrawing.current = false;
  };

  // Open review after coins reach wallet
  const handleCoinAnimationEnd = () => {
    if (reviewOpened.current) return;

    reviewOpened.current = true;

    const bookingId = reviewBookingId;

    dispatch(resetScratchCardUI());

    if (bookingId) {
      dispatch(openReviewDialog(bookingId));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <style>
  {`
    @keyframes coinFlyToWallet {
      0% {
        transform: translate(0, 0) scale(0.5);
        opacity: 0;
      }

      20% {
        opacity: 1;
        transform: translate(var(--coin-x), -40px) scale(1.2);
      }

      100% {
        transform: translate(var(--coin-x), -220px) scale(0.4);
        opacity: 0;
      }
    }

    .coin-fly {
      position: absolute;
      top: 50%;
      left: 50%;
      animation: coinFlyToWallet 1.15s cubic-bezier(.25,.8,.25,1) forwards;
    }

    @keyframes walletPulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.12);
      }
    }

    .wallet-pulse {
      animation: walletPulse 0.8s ease-in-out 1.2s 2;
    }

    @media (prefers-reduced-motion: reduce) {
      .coin-fly {
        animation: none;
      }

      .wallet-pulse {
        animation: none;
      }
    }
  `}
</style>

      <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
        {/* Header */}
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-emerald-100 p-4">
            <Gift className="h-8 w-8 text-emerald-600" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900">Your Ride Reward!</h2>

        <p className="mt-2 text-sm text-gray-500">
          Scratch the card to reveal your reward.
        </p>

        {/* Reward card */}
        <div className="relative mx-auto mt-6 flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700">
          {isRevealed && (
            <div className="animate-in zoom-in duration-500">
              <Sparkles className="mx-auto mb-2 h-8 w-8 text-yellow-300" />

              <div className="flex items-center justify-center gap-2 text-4xl font-extrabold text-white">
                <Coins className="h-9 w-9 text-yellow-300" />
                {scratchCard.rewardCoins}
              </div>

              <p className="mt-2 font-semibold text-white">Congratulations!</p>
            </div>
          )}

          {!isRevealed && (
            <canvas
              ref={(node) => {
                canvasRef.current = node;
                initializeCanvas(node);
              }}
              width={600}
              height={300}
              className="absolute inset-0 h-full w-full touch-none cursor-crosshair"
              onPointerDown={handlePointerDown}
              onPointerMove={scratch}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onLostPointerCapture={handlePointerUp}
            />
          )}
        </div>

        {/* Instructions */}
        <p className="mt-4 text-sm text-gray-500">
          {isClaiming
            ? "Verifying your reward..."
            : isClaimed
              ? "Your reward is on its way to your wallet!"
              : "Use your finger or mouse to scratch the card."}
        </p>

        {/* Wallet and coin animation */}
        {isClaimed && (
          <div className="relative mt-6">
            {/* Flying coins */}
            <div className="pointer-events-none absolute left-1/2 top-16 z-20">
              {[
                { x: "-75px", delay: "0ms" },
                { x: "-38px", delay: "100ms" },
                { x: "0px", delay: "200ms" },
                { x: "38px", delay: "300ms" },
                { x: "75px", delay: "400ms" },
              ].map((coin, index) => (
                <span
                  key={index}
                  onAnimationEnd={
                    index === 4 ? handleCoinAnimationEnd : undefined
                  }
                  className="coin-fly absolute left-0 top-0 text-yellow-500 drop-shadow-lg"
                  style={
                    {
                      "--coin-x": coin.x,
                      animationDelay: coin.delay,
                    } as React.CSSProperties
                  }
                >
                  <Coins size={30} fill="#FACC15" stroke="#B45309" />
                </span>
              ))}
            </div>

            {/* Wallet */}
            <div className="wallet-pulse relative z-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center justify-center gap-2 text-emerald-700">
                <Wallet size={24} />

                <p className="font-semibold">My Wallet</p>
              </div>

              <p className="mt-2 text-3xl font-extrabold text-emerald-800">
                {wallet.coins}
                <span className="ml-2 text-lg font-semibold">Coins</span>
              </p>

              <p className="mt-1 text-xs font-medium text-emerald-600">
                +{scratchCard.rewardCoins} coins earned!
              </p>
            </div>
          </div>
        )}

        {/* Claim loading */}
        {isClaiming && (
          <div className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-emerald-600">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
            Adding your reward...
          </div>
        )}
      </div>
    </div>
  );
};

export default ScratchCard;